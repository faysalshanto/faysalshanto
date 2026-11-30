// Server-side security utilities for API route handlers.
// Do NOT import this file from any 'use client' component.

import { NextResponse } from 'next/server';

export const NO_STORE_HEADERS: Record<string, string> = {
  'Cache-Control': 'no-store, no-cache, must-revalidate, private',
  Pragma: 'no-cache',
};

const EMAIL_REGEX = /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9-]+(?:\.[a-zA-Z0-9-]+)+$/;

// Strip ASCII control chars (except \n and \t in multiline body) and ANSI escapes
export function sanitizeMultiline(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '')
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLen);
}

// Strip all newlines/CR/control chars for single-line fields, email headers, and logs
export function sanitizeSingleLine(input: unknown, maxLen: number): string {
  if (typeof input !== 'string') return '';
  return input
    .replace(/\u001b\[[0-9;]*[a-zA-Z]/g, '')
    .replace(/[\r\n\x00-\x1F\x7F]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, maxLen);
}

export function isValidEmail(email: string): boolean {
  if (!email || email.length < 3 || email.length > 254) return false;
  if (/[\r\n\s]/.test(email)) return false;
  return EMAIL_REGEX.test(email);
}

export function getClientIp(request: Request): string {
  const xff = request.headers.get('x-forwarded-for');
  if (xff) {
    const first = xff.split(',')[0]?.trim();
    if (first) return sanitizeSingleLine(first, 64);
  }
  const realIp = request.headers.get('x-real-ip');
  if (realIp) return sanitizeSingleLine(realIp, 64);
  return 'unknown';
}

export function isAllowedOrigin(request: Request): boolean {
  const origin = request.headers.get('origin');
  const referer = request.headers.get('referer');

  // If neither Origin nor Referer is sent (e.g., server-to-server or curl test), allow only if no browser cross-origin mismatch;
  // in browsers, POST fetch/form always includes Origin.
  if (!origin && !referer) return true;

  const allowedHosts = new Set<string>([
    'faysalshanto.vercel.app',
    'localhost:3000',
    '127.0.0.1:3000',
  ]);
  if (process.env.VERCEL_URL) {
    allowedHosts.add(process.env.VERCEL_URL.toLowerCase());
  }
  if (process.env.VERCEL_BRANCH_URL) {
    allowedHosts.add(process.env.VERCEL_BRANCH_URL.toLowerCase());
  }

  const checkUrlHost = (raw: string): boolean => {
    try {
      const parsed = new URL(raw);
      return allowedHosts.has(parsed.host.toLowerCase());
    } catch {
      return false;
    }
  };

  if (origin) return checkUrlHost(origin);
  if (referer) return checkUrlHost(referer);
  return false;
}

export type JsonReadResult =
  | { ok: true; data: Record<string, unknown> }
  | { ok: false; status: number; message: string };

export async function readJsonWithLimit(
  request: Request,
  maxBytes = 16 * 1024
): Promise<JsonReadResult> {
  const contentType = request.headers.get('content-type') || '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return { ok: false, status: 415, message: 'Content-Type must be application/json.' };
  }

  const contentLength = request.headers.get('content-length');
  if (contentLength && Number(contentLength) > maxBytes) {
    return { ok: false, status: 413, message: 'Request payload is too large.' };
  }

  let rawText = '';
  try {
    rawText = await request.text();
  } catch {
    return { ok: false, status: 400, message: 'Unable to read request body.' };
  }

  if (Buffer.byteLength(rawText, 'utf8') > maxBytes) {
    return { ok: false, status: 413, message: 'Request payload is too large.' };
  }

  try {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      return { ok: false, status: 400, message: 'Invalid JSON payload.' };
    }
    return { ok: true, data: parsed as Record<string, unknown> };
  } catch {
    return { ok: false, status: 400, message: 'Malformed JSON body.' };
  }
}

// Per-instance sliding-window rate limiter fallback.
// Note: In multi-instance serverless environments (Vercel), configure Upstash Redis
// (UPSTASH_REDIS_REST_URL + UPSTASH_REDIS_REST_TOKEN) or Vercel WAF for distributed rate limiting.
const memoryBuckets = new Map<string, number[]>();

export async function checkRateLimit(
  ip: string,
  scope: 'contact' | 'newsletter',
  maxRequests = 5,
  windowMs = 10 * 60 * 1000
): Promise<{ allowed: boolean; retryAfterSec: number }> {
  const key = `rl:${scope}:${ip}`;
  const now = Date.now();

  const upstashUrl = process.env.UPSTASH_REDIS_REST_URL;
  const upstashToken = process.env.UPSTASH_REDIS_REST_TOKEN;

  if (upstashUrl && upstashToken) {
    try {
      const windowSec = Math.ceil(windowMs / 1000);
      const incrRes = await fetch(`${upstashUrl}/incr/${encodeURIComponent(key)}`, {
        method: 'POST',
        headers: { Authorization: `Bearer ${upstashToken}` },
      });
      const incrJson = (await incrRes.json().catch(() => null)) as { result?: number } | null;
      const count = incrJson?.result ?? 1;
      if (count === 1) {
        await fetch(`${upstashUrl}/expire/${encodeURIComponent(key)}/${windowSec}`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${upstashToken}` },
        });
      }
      if (count > maxRequests) {
        return { allowed: false, retryAfterSec: windowSec };
      }
      return { allowed: true, retryAfterSec: 0 };
    } catch {
      // Fall through to in-memory limiter if Upstash is temporarily unreachable
    }
  }

  const timestamps = (memoryBuckets.get(key) || []).filter((t) => now - t < windowMs);
  if (timestamps.length >= maxRequests) {
    const oldest = timestamps[0] ?? now;
    const retryAfterSec = Math.max(1, Math.ceil((windowMs - (now - oldest)) / 1000));
    memoryBuckets.set(key, timestamps);
    return { allowed: false, retryAfterSec };
  }

  timestamps.push(now);
  memoryBuckets.set(key, timestamps);
  return { allowed: true, retryAfterSec: 0 };
}

export function methodNotAllowed() {
  return NextResponse.json(
    { success: false, message: 'Method not allowed.' },
    {
      status: 405,
      headers: {
        Allow: 'POST',
        ...NO_STORE_HEADERS,
      },
    }
  );
}
