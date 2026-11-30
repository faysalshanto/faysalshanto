import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { ArrowLeft, ArrowRight, ArrowUpRight } from 'lucide-react';
import { blogPosts, MEDIUM_PROFILE_URL } from '@/data/blog';
import { SITE_IDENTITY } from '@/data/portfolio';
import BackToTop from '@/components/editorial/BackToTop';

export const metadata: Metadata = {
  title: 'Blog & Essays | Faysal Ibne Safir Shanto',
  description:
    'Selected essays on AI, startups, Bangladesh’s economy, finance, business, and digital transformation by Faysal Ibne Safir Shanto.',
  alternates: {
    canonical: 'https://faysalshanto.vercel.app/blog',
  },
};

export default function BlogIndex() {
  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] relative overflow-x-hidden">
      <div className="film-grain" aria-hidden="true" />

      <header className="fixed top-0 left-0 right-0 z-40 pt-4 px-4 sm:px-8">
        <nav
          aria-label="Blog navigation"
          className="max-w-6xl mx-auto flex items-center justify-between border hairline bg-[#05070b]/85 backdrop-blur-xl rounded-full px-4 sm:px-6 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)]"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] hover:text-[#19BFEF] transition-colors uppercase"
          >
            <ArrowLeft size={14} />
            <span>BACK TO PORTFOLIO</span>
          </Link>
          <span className="hidden sm:inline-block font-mono text-[11px] tracking-[0.16em] text-[#94a3b8] uppercase">
            BLOG / ESSAYS
          </span>
          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] tracking-[0.14em] text-[#f5f7fa] hover:text-[#19BFEF] transition-colors uppercase"
          >
            MEDIUM ↗
          </a>
        </nav>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-5 sm:px-8 pt-28 pb-20 space-y-14">
        <header className="space-y-4 border-b hairline pb-8">
          <span className="type-label text-[#19BFEF] uppercase block">
            WRITING &amp; INSIGHTS
          </span>
          <h1 className="type-statement uppercase text-[#f5f7fa]">
            SELECTED ESSAYS
          </h1>
          <p className="type-body text-[#94a3b8] max-w-2xl">
            Selected thinking on finance, business, AI, startups, and Bangladesh’s economic
            opportunity by {SITE_IDENTITY.name}.
          </p>
        </header>

        <div className="space-y-8">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="grid grid-cols-1 lg:grid-cols-12 border hairline bg-[#0b1120] overflow-hidden"
            >
              <div className="lg:col-span-5 aspect-[16/10] lg:aspect-auto bg-[#05070b] border-b lg:border-b-0 lg:border-r hairline overflow-hidden">
                <img
                  src={post.coverImage}
                  alt={post.coverAlt}
                  loading="lazy"
                  className="w-full h-full object-cover brightness-90 contrast-105"
                />
              </div>
              <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-between gap-6">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.12em] uppercase">
                    <span className="text-[#19BFEF]">{post.category}</span>
                    <span className="text-[#94a3b8]">•</span>
                    <span className="text-[#94a3b8]">{post.readingTime}</span>
                    <span className="text-[#94a3b8]">•</span>
                    <span className="text-[#94a3b8]">{post.date}</span>
                  </div>
                  <h2 className="type-section uppercase text-[#f5f7fa]">
                    <Link
                      href={`/blog/${post.slug}`}
                      className="hover:text-[#19BFEF] transition-colors"
                    >
                      {post.title}
                    </Link>
                  </h2>
                  <p className="type-body text-[#cbd5e1]">{post.subtitle}</p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t hairline">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-2 bg-[#1677FF] hover:bg-[#19BFEF] hover:text-[#05070b] text-[#f5f7fa] font-mono text-xs tracking-[0.14em] uppercase px-5 py-3 transition-colors"
                  >
                    READ ARTICLE <ArrowRight size={14} />
                  </Link>
                  <a
                    href={post.mediumUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="editorial-link font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#f5f7fa] uppercase"
                  >
                    READ ON MEDIUM <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="flex justify-end pt-4 border-t hairline">
          <a
            href={MEDIUM_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="editorial-link font-mono text-xs tracking-[0.12em] text-[#94a3b8] hover:text-[#19BFEF] uppercase"
          >
            VIEW ALL WRITINGS ON MEDIUM <ArrowRight size={13} />
          </a>
        </div>
      </main>

      <footer className="border-t hairline py-10 px-5 sm:px-8">
        <div className="max-w-6xl mx-auto flex flex-wrap items-center justify-between gap-4 font-mono text-[11px] tracking-[0.14em] text-[#94a3b8] uppercase">
          <span>{SITE_IDENTITY.name}</span>
          <span>© 2026 {SITE_IDENTITY.name}</span>
        </div>
      </footer>

      <BackToTop />
    </div>
  );
}
