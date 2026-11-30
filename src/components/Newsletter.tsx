'use client';

import React, { useState } from 'react';
import { Send, CheckCircle2, AlertCircle, Loader2, RefreshCw } from 'lucide-react';

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!email || !email.includes('@')) return;

    setStatus('loading');
    setErrorMessage(null);

    try {
      let isSuccess = false;
      let errorMsg = 'Failed to subscribe. Please try again.';

      // Attempt 1: Next.js API route /api/newsletter
      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        const data = await res.json();
        if (res.ok && data.success) {
          isSuccess = true;
        } else if (data.message) {
          errorMsg = data.message;
        }
      } catch {
        // Fallback to direct Web3Forms endpoint if API route is unreachable
      }

      // Attempt 2: Direct Web3Forms API submission fallback
      if (!isSuccess) {
        const accessKey =
          process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY ||
          '34828451-c749-4c08-ae14-3a611387235f';

        const web3Res = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            access_key: accessKey,
            email,
            subject: `New Newsletter Subscriber: ${email}`,
            from_name: 'Faysal Portfolio Newsletter',
            message: `New subscriber email: ${email}`,
            form_name: 'Newsletter Subscription',
            to_email: 'faysal.shanto.official@gmail.com',
          }),
        });

        const web3Data = await web3Res.json();
        if (web3Res.ok && web3Data.success) {
          isSuccess = true;
        } else if (web3Data.message) {
          errorMsg = web3Data.message;
        }
      }

      if (isSuccess) {
        setStatus('success');
      } else {
        setStatus('error');
        setErrorMessage(errorMsg);
      }
    } catch (err: unknown) {
      console.error('Subscription error:', err);
      setStatus('error');
      setErrorMessage('Network connection error. Please check your internet and try again.');
    }
  };

  const handleReset = () => {
    setStatus('idle');
    setEmail('');
    setErrorMessage(null);
  };

  return (
    <section className="relative z-10 py-16 px-5 sm:px-8 border-t hairline bg-[#05070b]">
      <div className="max-w-5xl mx-auto border hairline bg-[#0b1120] p-6 sm:p-10 md:p-12">
        {status === 'success' ? (
          <div role="status" className="space-y-4 text-center max-w-md mx-auto">
            <div className="w-12 h-12 rounded-full border border-emerald-500/40 bg-emerald-500/10 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 size={22} />
            </div>
            <h3 className="type-card uppercase text-[#f5f7fa]">You&apos;re on the list.</h3>
            <p className="type-body text-[#94a3b8]">
              See you in your inbox ({email}).
            </p>
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.12em] text-[#38bdf8] hover:underline uppercase cursor-pointer"
            >
              <RefreshCw size={13} /> Subscribe another email
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-2">
              <span className="type-label text-[#38bdf8] uppercase block">NEWSLETTER</span>
              <h3 className="type-section uppercase text-[#f5f7fa]">Notes worth opening.</h3>
              <p className="type-body text-[#94a3b8]">
                Occasional notes on finance, business, digital growth, entrepreneurship and things I&apos;m building.
              </p>
            </div>
            <div className="lg:col-span-6">
              {status === 'error' && errorMessage && (
                <div className="mb-4 flex items-center gap-2.5 p-3 border border-red-500/40 bg-red-950/40 text-red-300 text-xs">
                  <AlertCircle size={15} className="shrink-0" />
                  <span>{errorMessage}</span>
                </div>
              )}
              <form onSubmit={handleSubmit} className="space-y-2.5">
                <label htmlFor="subpage-newsletter-email" className="sr-only">
                  Email address
                </label>
                <div className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="subpage-newsletter-email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@domain.com"
                    disabled={status === 'loading'}
                    className="flex-1 min-h-[46px] bg-[#05070b] border hairline focus:border-[#38bdf8] focus:outline-none px-4 py-3 text-sm text-[#f5f7fa] placeholder:text-[#94a3b8]/60"
                  />
                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    className="min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#2563eb] bg-[#2563eb]/15 hover:bg-[#2563eb] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-6 py-3 transition-colors cursor-pointer shrink-0"
                  >
                    {status === 'loading' ? <Loader2 size={14} className="animate-spin" /> : <Send size={13} />}
                    <span>{status === 'loading' ? 'Subscribing' : 'Subscribe'}</span>
                  </button>
                </div>
                <p className="font-mono text-[11px] tracking-[0.1em] text-[#94a3b8]">
                  No spam. Unsubscribe anytime.
                </p>
              </form>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
