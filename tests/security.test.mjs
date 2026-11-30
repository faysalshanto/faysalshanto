import test from 'node:test';
import assert from 'node:assert/strict';

// Live HTTP security integration tests against local production server (PORT 3000)
const BASE_URL = process.env.TEST_BASE_URL || 'http://127.0.0.1:3000';

test('Security headers and CSP are present on homepage', async () => {
  const res = await fetch(`${BASE_URL}/`);
  assert.equal(res.status, 200);
  assert.equal(res.headers.get('x-powered-by'), null, 'X-Powered-By must be disabled');
  assert.equal(res.headers.get('x-content-type-options'), 'nosniff');
  assert.equal(res.headers.get('x-frame-options'), 'SAMEORIGIN');
  assert.equal(res.headers.get('referrer-policy'), 'strict-origin-when-cross-origin');
  assert.equal(res.headers.get('cross-origin-opener-policy'), 'same-origin');
  assert.ok(res.headers.get('content-security-policy')?.includes("frame-ancestors 'self'"));
  assert.ok(res.headers.get('strict-transport-security')?.includes('max-age=31536000'));
  assert.ok(res.headers.get('permissions-policy')?.includes('camera=()'));
});

test('security.txt is accessible at /.well-known/security.txt', async () => {
  const res = await fetch(`${BASE_URL}/.well-known/security.txt`);
  assert.equal(res.status, 200);
  const text = await res.text();
  assert.ok(text.includes('Contact: mailto:faysal.shanto.official@gmail.com'));
});

test('/api/contact rejects unsupported HTTP methods (GET -> 405)', async () => {
  const res = await fetch(`${BASE_URL}/api/contact`, { method: 'GET' });
  assert.equal(res.status, 405);
  assert.equal(res.headers.get('allow'), 'POST');
});

test('/api/contact rejects non-JSON Content-Type (415)', async () => {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'text/plain' },
    body: 'hello',
  });
  assert.equal(res.status, 415);
});

test('/api/contact rejects cross-origin POST from untrusted origin (403)', async () => {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Origin: 'https://evil.example.com',
    },
    body: JSON.stringify({ name: 'Test', email: 'a@b.com', message: 'Hello world' }),
  });
  assert.equal(res.status, 403);
});

test('/api/contact rejects oversized payload (413)', async () => {
  const bigMsg = 'A'.repeat(20 * 1024);
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ name: 'Test', email: 'a@b.com', message: bigMsg }),
  });
  assert.equal(res.status, 413);
});

test('/api/contact rejects malformed JSON (400)', async () => {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: '{invalid-json',
  });
  assert.equal(res.status, 400);
});

test('/api/contact rejects invalid email (400) and sets no-store Cache-Control', async () => {
  const res = await fetch(`${BASE_URL}/api/contact`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      name: 'Test User',
      email: "bad-email\r\nBcc: victim@example.com",
      message: 'Valid message length here',
    }),
  });
  assert.equal(res.status, 400);
  assert.ok(res.headers.get('cache-control')?.includes('no-store'));
});

test('/api/newsletter rejects invalid email (400) and enforces rate limit (429 after 5 requests)', async () => {
  for (let i = 0; i < 5; i++) {
    const res = await fetch(`${BASE_URL}/api/newsletter`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-forwarded-for': '203.0.113.99',
      },
      body: JSON.stringify({ email: 'not-an-email' }),
    });
    assert.equal(res.status, 400);
  }
  const blocked = await fetch(`${BASE_URL}/api/newsletter`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-forwarded-for': '203.0.113.99',
    },
    body: JSON.stringify({ email: 'not-an-email' }),
  });
  assert.equal(blocked.status, 429);
  assert.ok(Number(blocked.headers.get('retry-after')) >= 1);
});
