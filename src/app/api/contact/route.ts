import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  isAllowedOrigin,
  isValidEmail,
  methodNotAllowed,
  NO_STORE_HEADERS,
  readJsonWithLimit,
  sanitizeMultiline,
  sanitizeSingleLine,
} from '@/lib/security';

export async function POST(request: Request) {
  const reqId = crypto.randomUUID().slice(0, 8);

  try {
    if (!isAllowedOrigin(request)) {
      return NextResponse.json(
        { success: false, message: 'Cross-origin request rejected.' },
        { status: 403, headers: NO_STORE_HEADERS }
      );
    }

    const ip = getClientIp(request);
    const rate = await checkRateLimit(ip, 'contact', 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many submissions. Please wait a few minutes before trying again.',
        },
        {
          status: 429,
          headers: {
            ...NO_STORE_HEADERS,
            'Retry-After': String(rate.retryAfterSec),
          },
        }
      );
    }

    const bodyResult = await readJsonWithLimit(request, 16 * 1024);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { success: false, message: bodyResult.message },
        { status: bodyResult.status, headers: NO_STORE_HEADERS }
      );
    }

    const body = bodyResult.data;

    // Honeypot check (bots fill hidden fields; silently accept without forwarding)
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: 'Message sent successfully!' },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    // Optional timing heuristic (reject instant < 1200ms bot posts)
    if (typeof body.startedAt === 'number' && Date.now() - body.startedAt < 1200) {
      return NextResponse.json(
        { success: false, message: 'Please take a moment before submitting.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const firstName = sanitizeSingleLine(body.firstName, 100);
    const lastName = sanitizeSingleLine(body.lastName, 100);
    const rawName = sanitizeSingleLine(body.name, 100);
    const fullName = rawName || sanitizeSingleLine(`${firstName} ${lastName}`, 100);
    const email = sanitizeSingleLine(body.email, 254);
    const message = sanitizeMultiline(body.message, 5000);

    if (!fullName || fullName.length < 1) {
      return NextResponse.json(
        { success: false, message: 'Please provide your name.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Please provide a valid email address.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    if (message.length < 5) {
      return NextResponse.json(
        { success: false, message: 'Please enter a message (at least 5 characters).' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
    const formspreeUrl = process.env.FORMSPREE_URL || process.env.NEXT_PUBLIC_FORMSPREE_URL;

    if (web3Key && web3Key !== 'your_web3forms_access_key_here') {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: web3Key,
          name: fullName,
          email,
          message,
          subject: `Portfolio Contact: Message from ${fullName}`,
          from_name: 'Faysal Portfolio Contact Form',
          replyto: email,
        }),
      });

      const data = (await response.json().catch(() => null)) as { success?: boolean } | null;
      if (response.ok && data?.success) {
        return NextResponse.json(
          { success: true, message: 'Message sent successfully!' },
          { status: 200, headers: NO_STORE_HEADERS }
        );
      }

      console.error(`[contact:${reqId}] Upstream Web3Forms failure status=${response.status}`);
      return NextResponse.json(
        { success: false, message: 'Unable to deliver message right now. Please try again later.' },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    if (formspreeUrl) {
      const response = await fetch(formspreeUrl, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: fullName,
          email,
          message,
          _subject: `Portfolio Contact: Message from ${fullName}`,
        }),
      });

      if (response.ok) {
        return NextResponse.json(
          { success: true, message: 'Message sent successfully!' },
          { status: 200, headers: NO_STORE_HEADERS }
        );
      }

      console.error(`[contact:${reqId}] Upstream Formspree failure status=${response.status}`);
      return NextResponse.json(
        { success: false, message: 'Unable to deliver message right now. Please try again later.' },
        { status: 502, headers: NO_STORE_HEADERS }
      );
    }

    console.error(`[contact:${reqId}] Contact form service key not configured`);
    return NextResponse.json(
      { success: false, message: 'Contact service is currently unavailable.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  } catch {
    console.error(`[contact:${reqId}] Unhandled contact route error`);
    return NextResponse.json(
      { success: false, message: 'An internal error occurred while sending your message.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const OPTIONS = methodNotAllowed;
