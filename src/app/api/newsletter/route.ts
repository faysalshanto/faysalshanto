import { NextResponse } from 'next/server';
import {
  checkRateLimit,
  getClientIp,
  isAllowedOrigin,
  isValidEmail,
  methodNotAllowed,
  NO_STORE_HEADERS,
  readJsonWithLimit,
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
    const rate = await checkRateLimit(ip, 'newsletter', 5, 10 * 60 * 1000);
    if (!rate.allowed) {
      return NextResponse.json(
        {
          success: false,
          message: 'Too many attempts. Please wait a few minutes before trying again.',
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

    const bodyResult = await readJsonWithLimit(request, 4 * 1024);
    if (!bodyResult.ok) {
      return NextResponse.json(
        { success: false, message: bodyResult.message },
        { status: bodyResult.status, headers: NO_STORE_HEADERS }
      );
    }

    const body = bodyResult.data;

    // Honeypot check
    if (typeof body.website === 'string' && body.website.trim().length > 0) {
      return NextResponse.json(
        { success: true, message: "You're on the list. See you in your inbox." },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    const email = sanitizeSingleLine(body.email, 254);
    if (!isValidEmail(email)) {
      return NextResponse.json(
        { success: false, message: 'Please enter a valid email address.' },
        { status: 400, headers: NO_STORE_HEADERS }
      );
    }

    let isSuccess = false;
    const web3Key = process.env.WEB3FORMS_ACCESS_KEY || process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;

    if (web3Key && web3Key !== 'your_web3forms_access_key_here') {
      try {
        const web3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: web3Key,
            email,
            subject: `New Newsletter Subscriber: ${email}`,
            from_name: 'Faysal Portfolio Newsletter',
            message: `New subscriber email recorded: ${email}`,
            form_name: 'Newsletter Subscription',
            to_email: 'faysal.shanto.official@gmail.com',
          }),
        });

        const web3Data = (await web3Res.json().catch(() => null)) as { success?: boolean } | null;
        if (web3Res.ok && web3Data?.success) {
          isSuccess = true;
        }
      } catch {
        console.error(`[newsletter:${reqId}] Web3Forms request failed`);
      }
    }

    const googleSheetUrl = process.env.GOOGLE_SHEET_NEWSLETTER_URL;
    if (googleSheetUrl) {
      try {
        const sheetRes = await fetch(googleSheetUrl, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email,
            timestamp: new Date().toISOString(),
            source: 'Faysal Portfolio Website Newsletter',
          }),
        });
        if (sheetRes.ok) {
          isSuccess = true;
        }
      } catch {
        console.error(`[newsletter:${reqId}] Google Sheet log failed`);
      }
    }

    if (isSuccess) {
      return NextResponse.json(
        {
          success: true,
          message: "You're on the list. See you in your inbox.",
        },
        { status: 200, headers: NO_STORE_HEADERS }
      );
    }

    return NextResponse.json(
      { success: false, message: 'Subscription service is currently unavailable.' },
      { status: 503, headers: NO_STORE_HEADERS }
    );
  } catch {
    console.error(`[newsletter:${reqId}] Unhandled newsletter route error`);
    return NextResponse.json(
      { success: false, message: 'An internal error occurred. Please try again.' },
      { status: 500, headers: NO_STORE_HEADERS }
    );
  }
}

export const GET = methodNotAllowed;
export const PUT = methodNotAllowed;
export const PATCH = methodNotAllowed;
export const DELETE = methodNotAllowed;
export const OPTIONS = methodNotAllowed;
