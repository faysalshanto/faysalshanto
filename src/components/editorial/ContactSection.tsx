'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';
import { blogPosts } from '@/data/blog';
import { ContactForm } from '@/components/ContactForm';
import { ScrollReveal, SectionHeader } from './ScrollReveal';

const CONVERSATION_TOPICS = [
  'Business',
  'Finance',
  'Marketing',
  'Brand Strategy',
  'Startups',
  'Digital Projects',
  'Collaboration',
];

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 sm:py-32 px-5 sm:px-8 md:px-12 border-b hairline">
      <div className="max-w-7xl mx-auto space-y-20">
        {/* Writing / Journal Snippet */}
        <ScrollReveal>
          <div className="border hairline bg-[#0a0c11] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <span className="font-mono text-[10px] tracking-[0.2em] text-[#22d3ee] uppercase">
                WRITING & ESSAYS // {blogPosts[0]?.date}
              </span>
              <h3 className="font-display text-2xl sm:text-3xl uppercase tracking-tight text-[#ededf0]">
                {blogPosts[0]?.title}
              </h3>
              <p className="text-xs sm:text-sm text-[#8b92a5] font-light">
                {blogPosts[0]?.excerpt}
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                href={`/blog/${blogPosts[0]?.slug}`}
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 border hairline hover:border-[#22d3ee] px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#ededf0] hover:text-[#22d3ee] transition-colors uppercase"
              >
                READ ESSAY <ArrowUpRight size={14} />
              </Link>
              <Link
                href="/blog"
                data-cursor="OPEN"
                className="inline-flex items-center gap-2 px-4 py-2.5 font-mono text-xs tracking-[0.16em] text-[#8b92a5] hover:text-[#ededf0] transition-colors uppercase"
              >
                ALL POSTS →
              </Link>
            </div>
          </div>
        </ScrollReveal>

        <ScrollReveal>
          <SectionHeader
            code="/ 08 — CONTACT"
            meta="FINAL SCENE // INITIATE CONVERSATION"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Closing Statement & Verified Contact Info */}
          <ScrollReveal variant="clip" className="lg:col-span-6 space-y-8">
            <h2 className="font-display text-[clamp(3.2rem,8vw,6.4rem)] font-semibold uppercase tracking-[-0.02em] leading-[0.88] text-[#ededf0]">
              LET&apos;S BUILD
              <span className="block text-[#8b92a5]">SOMETHING</span>
              <span className="block text-[#22d3ee]">MEANINGFUL.</span>
            </h2>

            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#8b92a5] uppercase">
                OPEN TO CONVERSATIONS AROUND
              </p>
              <div className="flex flex-wrap gap-2">
                {CONVERSATION_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="font-mono text-xs px-3 py-1.5 border hairline text-[#ededf0]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t hairline">
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#8b92a5] uppercase block">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  data-cursor="OPEN"
                  className="editorial-link font-mono text-sm sm:text-base text-[#22d3ee] mt-1"
                >
                  {SITE_IDENTITY.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#8b92a5]">
                <MapPin size={16} className="text-[#22d3ee] shrink-0 mt-0.5" />
                <span>{SITE_IDENTITY.campus}</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                {SITE_IDENTITY.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    data-cursor="OPEN"
                    className="editorial-link font-mono text-xs tracking-[0.16em] text-[#ededf0] hover:text-[#22d3ee] uppercase"
                  >
                    {soc.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Direct Message Form */}
          <ScrollReveal delayMs={120} className="lg:col-span-6 border hairline bg-[#0a0c11] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b hairline pb-4 mb-6 font-mono text-[11px] tracking-[0.18em] uppercase">
              <span className="text-[#ededf0]">SEND A DIRECT MESSAGE</span>
              <span className="text-[#22d3ee]">DHAKA, BD</span>
            </div>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
