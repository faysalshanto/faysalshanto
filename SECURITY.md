# Security Policy

## Supported Versions

Only the current production deployment (`main` branch on `https://faysalshanto.vercel.app/`) is actively supported with security updates.

## Reporting a Vulnerability

If you discover a security issue in this portfolio application, please report it responsibly:

- **Contact**: `faysal.shanto.official@gmail.com`
- **Subject**: `[Security Report] faysalshanto.vercel.app`
- **Please include**: A clear description of the issue, reproduction steps, and potential impact.

Please do not perform destructive testing, denial-of-service attacks, or automated spam against the live contact/newsletter endpoints.

## Architecture & Threat Model Summary

- **Public Attack Surface**: Static portfolio pages, `/api/contact`, and `/api/newsletter`.
- **Protections**:
  - Server-side input validation, control-character/header-injection sanitization, `application/json` enforcement, and body-size limits (`16 KB` contact, `4 KB` newsletter).
  - Same-origin `Origin`/`Referer` validation, honeypot & timing heuristics, and sliding-window rate limiting (`UPSTASH_REDIS_REST_URL` / `UPSTASH_REDIS_REST_TOKEN` supported for distributed enforcement).
  - Strict HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options: SAMEORIGIN`, `Cross-Origin-Opener-Policy: same-origin`).
  - No database credentials or private API keys exposed in client bundles.
