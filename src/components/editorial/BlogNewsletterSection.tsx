'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2, AlertCircle, Loader2 } from 'lucide-react';
import { blogPosts, MEDIUM_PROFILE_URL } from '@/data/blog';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

export default function BlogNewsletterSection() {
  const primaryPost = blogPosts[0];
  const secondaryPost = blogPosts[1];

  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubscribe = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !trimmed.includes('@')) {
      setStatus('error');
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    setStatus('loading');
    setErrorMessage(null);

    try {
      let isSuccess = false;
      let errorMsg = 'Unable to subscribe right now. Please try again.';

      try {
        const res = await fetch('/api/newsletter', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email: trimmed }),
        });
        const data = await res.json().catch(() => null);
        if (res.ok && data?.success) {
          isSuccess = true;
        } else if (data?.message) {
          errorMsg = data.message;
        }
      } catch {
        // Fallback to direct Web3Forms endpoint if API route is unavailable
      }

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
            email: trimmed,
            subject: `New Newsletter Subscriber: ${trimmed}`,
            from_name: 'Faysal Portfolio Newsletter',
            message: `New subscriber email: ${trimmed}`,
            form_name: 'Newsletter Subscription',
            to_email: 'faysal.shanto.official@gmail.com',
          }),
        });

        const web3Data = await web3Res.json().catch(() => null);
        if (web3Res.ok && web3Data?.success) {
          isSuccess = true;
        } else if (web3Data?.message) {
          errorMsg = web3Data.message;
        }
      }

      if (isSuccess) {
        setStatus('success');
        setEmail('');
      } else {
        setStatus('error');
        setErrorMessage(errorMsg);
      }
    } catch {
      setStatus('error');
      setErrorMessage('Network error occurred. Please check your connection and try again.');
    }
  };

  return (
    <section id="writing" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline bg-[#05070b]">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* BLOG / ESSAYS */}
        <div className="space-y-10">
          <ScrollReveal>
            <SectionHeader
              code="BLOG / ESSAYS"
              meta="SELECTED THINKING ON FINANCE, BUSINESS, AI & STARTUPS"
              title="SELECTED ESSAYS"
            />
          </ScrollReveal>

          {/* Primary Featured Article */}
          {primaryPost && (
            <ScrollReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 border hairline bg-[#0b1120] overflow-hidden">
                <div className="lg:col-span-6 relative aspect-[16/10] lg:aspect-auto lg:min-h-[340px] bg-[#05070b] overflow-hidden border-b lg:border-b-0 lg:border-r hairline">
                  <img
                    src={primaryPost.coverImage}
                    alt={primaryPost.coverAlt}
                    loading="lazy"
                    className="w-full h-full object-cover brightness-90 contrast-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/85 via-[#05070b]/20 to-transparent" />
                  <div className="pointer-events-none absolute inset-0 bg-[#1677FF]/[0.06]" />
                  <span className="absolute top-4 left-5 font-mono text-[10px] tracking-[0.14em] text-[#19BFEF] bg-[#05070b]/85 border hairline px-2.5 py-1 uppercase">
                    FEATURED
                  </span>
                </div>

                <div className="lg:col-span-6 p-6 sm:p-10 flex flex-col justify-between gap-8">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <span className="text-[#19BFEF]">{primaryPost.category}</span>
                      <span className="text-[#94a3b8]">•</span>
                      <span className="text-[#94a3b8]">{primaryPost.readingTime}</span>
                      <span className="text-[#94a3b8]">•</span>
                      <span className="text-[#94a3b8]">{primaryPost.date}</span>
                    </div>

                    <h3 className="type-statement uppercase text-[#f5f7fa]">
                      <Link
                        href={`/blog/${primaryPost.slug}`}
                        className="hover:text-[#19BFEF] transition-colors"
                      >
                        {primaryPost.title}
                      </Link>
                    </h3>

                    <p className="type-body text-[#cbd5e1]">{primaryPost.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-6 border-t hairline">
                    <Link
                      href={`/blog/${primaryPost.slug}`}
                      className="inline-flex items-center gap-2.5 bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors"
                    >
                      READ ARTICLE <ArrowRight size={14} />
                    </Link>

                    <a
                      href={primaryPost.mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#f5f7fa] uppercase"
                    >
                      MEDIUM <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* Secondary Featured Article */}
          {secondaryPost && (
            <ScrollReveal>
              <article className="grid grid-cols-1 lg:grid-cols-12 border hairline bg-[#0b1120]/70 overflow-hidden">
                <div className="lg:col-span-4 relative aspect-[16/10] lg:aspect-auto bg-[#05070b] overflow-hidden border-b lg:border-b-0 lg:border-r hairline">
                  <img
                    src={secondaryPost.coverImage}
                    alt={secondaryPost.coverAlt}
                    loading="lazy"
                    className="w-full h-full object-cover brightness-90 contrast-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#05070b]/80 via-transparent to-transparent" />
                </div>

                <div className="lg:col-span-8 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="space-y-3">
                    <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                      <span className="text-[#19BFEF]">{secondaryPost.category}</span>
                      <span className="text-[#94a3b8]">•</span>
                      <span className="text-[#94a3b8]">{secondaryPost.readingTime}</span>
                      <span className="text-[#94a3b8]">•</span>
                      <span className="text-[#94a3b8]">{secondaryPost.date}</span>
                    </div>

                    <h3 className="type-section uppercase text-[#f5f7fa]">
                      <Link
                        href={`/blog/${secondaryPost.slug}`}
                        className="hover:text-[#19BFEF] transition-colors"
                      >
                        {secondaryPost.title}
                      </Link>
                    </h3>

                    <p className="type-body text-[#cbd5e1]">{secondaryPost.subtitle}</p>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t hairline">
                    <Link
                      href={`/blog/${secondaryPost.slug}`}
                      className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.14em] text-[#19BFEF] hover:text-[#f5f7fa] uppercase transition-colors"
                    >
                      READ ARTICLE <ArrowRight size={14} />
                    </Link>

                    <a
                      href={secondaryPost.mediumUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="editorial-link font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#f5f7fa] uppercase"
                    >
                      MEDIUM <ArrowUpRight size={13} />
                    </a>
                  </div>
                </div>
              </article>
            </ScrollReveal>
          )}

          {/* Subtle Medium Profile Link */}
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            <Link
              href="/blog"
              className="font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#19BFEF] uppercase transition-colors"
            >
              ESSAYS ARCHIVE →
            </Link>
            <a
              href={MEDIUM_PROFILE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="editorial-link font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#f5f7fa] uppercase"
            >
              VIEW ALL WRITINGS ON MEDIUM <ArrowRight size={13} />
            </a>
          </div>
        </div>

        {/* NEWSLETTER */}
        <ScrollReveal>
          <div className="relative border hairline bg-[#0b1120] p-6 sm:p-10 md:p-12 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 right-0 h-64 w-64 rounded-full bg-[#1677FF]/[0.1] blur-[100px]"
            />

            <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-6 space-y-3">
                <span className="type-label text-[#19BFEF] uppercase block">
                  NEWSLETTER // DISPATCHES
                </span>
                <h3 className="type-section uppercase text-[#f5f7fa]">
                  Notes worth opening.
                </h3>
                <p className="type-body text-[#94a3b8] max-w-lg">
                  Read Faysal&apos;s ideas and get occasional updates when new essays, projects or
                  insights are published.
                </p>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {status === 'success' ? (
                  <div
                    role="status"
                    className="border border-emerald-500/35 bg-emerald-500/10 p-5 flex items-start justify-between gap-4"
                  >
                    <div className="flex items-start gap-3">
                      <CheckCircle2 size={18} className="text-emerald-400 shrink-0 mt-0.5" />
                      <div className="space-y-1">
                        <p className="text-sm font-medium text-[#f5f7fa]">
                          You&apos;re on the list. See you in your inbox.
                        </p>
                        <button
                          type="button"
                          onClick={() => setStatus('idle')}
                          className="font-mono text-[11px] tracking-[0.12em] text-[#19BFEF] hover:underline uppercase cursor-pointer"
                        >
                          Subscribe another email
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubscribe} noValidate className="space-y-3">
                    <label htmlFor="newsletter-email" className="sr-only">
                      Email address
                    </label>
                    <div className="flex flex-col sm:flex-row gap-3">
                      <input
                        id="newsletter-email"
                        type="email"
                        name="email"
                        required
                        autoComplete="email"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (status === 'error') setStatus('idle');
                        }}
                        placeholder="you@domain.com"
                        disabled={status === 'loading'}
                        className="flex-1 min-h-[46px] bg-[#05070b] border hairline focus:border-[#19BFEF] focus:outline-none px-4 py-3 text-sm text-[#f5f7fa] placeholder:text-[#94a3b8]/60 transition-colors disabled:opacity-60"
                      />
                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 border border-[#1677FF] bg-[#1677FF]/15 hover:bg-[#1677FF] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-6 py-3 transition-colors cursor-pointer disabled:opacity-60 shrink-0"
                      >
                        {status === 'loading' ? (
                          <>
                            <Loader2 size={14} className="animate-spin" />
                            <span>SUBSCRIBING</span>
                          </>
                        ) : (
                          <span>SUBSCRIBE</span>
                        )}
                      </button>
                    </div>

                    {status === 'error' && errorMessage && (
                      <p
                        role="alert"
                        className="flex items-center gap-2 text-xs text-red-400"
                      >
                        <AlertCircle size={14} className="shrink-0" />
                        <span>{errorMessage}</span>
                      </p>
                    )}

                    <p className="font-mono text-[11px] tracking-[0.1em] text-[#94a3b8]">
                      No spam. Unsubscribe anytime.
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
