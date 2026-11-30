'use client';

import React from 'react';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { SITE_IDENTITY } from '@/data/portfolio';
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
      <div className="max-w-7xl mx-auto space-y-16">
        <ScrollReveal>
          <SectionHeader
            code="/ 08 — CONTACT"
            meta="FINAL SCENE // INITIATE CONVERSATION"
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left: Closing Statement & Verified Contact Info */}
          <ScrollReveal variant="clip" className="lg:col-span-6 space-y-8">
            <h2 className="type-statement uppercase text-[#f5f7fa]">
              LET&apos;S BUILD
              <span className="block text-[#94a3b8]">SOMETHING</span>
              <span className="block text-[#19BFEF]">MEANINGFUL.</span>
            </h2>

            <div className="space-y-3">
              <p className="font-mono text-[11px] tracking-[0.2em] text-[#94a3b8] uppercase">
                OPEN TO CONVERSATIONS AROUND
              </p>
              <div className="flex flex-wrap gap-2">
                {CONVERSATION_TOPICS.map((topic) => (
                  <span
                    key={topic}
                    className="font-mono text-xs px-3 py-1.5 border hairline text-[#f5f7fa]"
                  >
                    {topic}
                  </span>
                ))}
              </div>
            </div>

            <div className="space-y-4 pt-6 border-t hairline">
              <div>
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase block">
                  DIRECT EMAIL
                </span>
                <a
                  href={`mailto:${SITE_IDENTITY.email}`}
                  className="editorial-link font-mono text-sm sm:text-base text-[#19BFEF] mt-1"
                >
                  {SITE_IDENTITY.email}
                </a>
              </div>

              <div className="flex items-start gap-2.5 text-xs sm:text-sm text-[#94a3b8]">
                <MapPin size={16} className="text-[#19BFEF] shrink-0 mt-0.5" />
                <span>{SITE_IDENTITY.campus}</span>
              </div>

              <div className="flex flex-wrap gap-4 pt-2">
                {SITE_IDENTITY.socials.map((soc) => (
                  <a
                    key={soc.label}
                    href={soc.href}
                    target="_blank"
                    rel="noreferrer"
                    className="editorial-link font-mono text-xs tracking-[0.16em] text-[#f5f7fa] hover:text-[#19BFEF] uppercase"
                  >
                    {soc.label} <ArrowUpRight size={13} />
                  </a>
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Right: Direct Message Form */}
          <ScrollReveal delayMs={120} className="lg:col-span-6 border hairline bg-[#0b1120] p-6 sm:p-8">
            <div className="flex items-center justify-between border-b hairline pb-4 mb-6 font-mono text-[11px] tracking-[0.18em] uppercase">
              <span className="text-[#f5f7fa]">SEND A DIRECT MESSAGE</span>
              <span className="text-[#19BFEF]">DHAKA, BD</span>
            </div>
            <ContactForm />
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
