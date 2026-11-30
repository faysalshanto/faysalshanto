import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, ArrowUpRight, Calendar, MapPin } from 'lucide-react';
import { VOLUNTEERING_ITEMS, SITE_IDENTITY } from '@/data/portfolio';
import BackToTop from '@/components/editorial/BackToTop';

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return VOLUNTEERING_ITEMS.map((item) => ({
    slug: item.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const item = VOLUNTEERING_ITEMS.find((entry) => entry.slug === slug);

  if (!item) {
    return {
      title: `Volunteering Archive | ${SITE_IDENTITY.name}`,
    };
  }

  const title = `${item.org} — Volunteering & Community Service | ${SITE_IDENTITY.name}`;
  const canonicalUrl = `https://faysalshanto.vercel.app/volunteering/${item.slug}`;

  return {
    title,
    description: item.introduction,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title,
      description: item.summary,
      url: canonicalUrl,
      siteName: `${SITE_IDENTITY.name} Portfolio`,
      images: [
        {
          url: item.image,
          width: 1200,
          height: 750,
          alt: item.imageAlt,
        },
      ],
      locale: 'en_US',
      type: 'article',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description: item.summary,
      images: [item.image],
    },
  };
}

export default async function VolunteeringDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const index = VOLUNTEERING_ITEMS.findIndex((entry) => entry.slug === slug);

  if (index === -1) {
    notFound();
  }

  const item = VOLUNTEERING_ITEMS[index];
  const prevItem =
    VOLUNTEERING_ITEMS[(index - 1 + VOLUNTEERING_ITEMS.length) % VOLUNTEERING_ITEMS.length];
  const nextItem = VOLUNTEERING_ITEMS[(index + 1) % VOLUNTEERING_ITEMS.length];

  return (
    <div className="min-h-screen bg-[#05070b] text-[#f5f7fa] relative overflow-x-hidden">
      <div className="film-grain" aria-hidden="true" />

      {/* Top Editorial Bar */}
      <header className="sticky top-0 z-40 border-b hairline bg-[#05070b]/90 backdrop-blur-md">
        <div className="max-w-6xl mx-auto px-6 sm:px-10 h-16 flex items-center justify-between gap-4">
          <Link
            href="/#volunteering"
            className="inline-flex items-center gap-2.5 font-mono text-[11px] tracking-[0.18em] uppercase text-[#cbd5e1] hover:text-[#19BFEF] transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#19BFEF]"
          >
            <ArrowLeft className="w-3.5 h-3.5 text-[#19BFEF]" />
            <span>VOLUNTEERING & COMMUNITY SERVICE</span>
          </Link>

          <span className="hidden sm:inline-block font-mono text-[10px] tracking-[0.2em] text-[#94a3b8] uppercase">
            ARCHIVE // {String(index + 1).padStart(2, '0')} OF{' '}
            {String(VOLUNTEERING_ITEMS.length).padStart(2, '0')}
          </span>
        </div>
      </header>

      <main className="relative z-10 max-w-6xl mx-auto px-6 sm:px-10 pt-12 sm:pt-16 pb-24 space-y-12 sm:space-y-16">
        {/* Header Metadata & Title */}
        <section className="space-y-6 border-b hairline pb-10">
          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px] tracking-[0.18em] uppercase">
            <span className="text-[#19BFEF] border border-[#19BFEF]/30 bg-[#19BFEF]/10 px-3 py-1">
              {item.category}
            </span>
            <span className="text-[#94a3b8] border hairline bg-[#0b1120] px-3 py-1">
              {item.role}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[#94a3b8] px-2 py-1">
              <Calendar className="w-3.5 h-3.5 text-[#19BFEF]" />
              {item.period}
            </span>
            {item.location ? (
              <span className="inline-flex items-center gap-1.5 text-[#94a3b8] px-2 py-1">
                <MapPin className="w-3.5 h-3.5 text-[#19BFEF]" />
                {item.location}
              </span>
            ) : null}
          </div>

          <h1 className="type-section text-[#f5f7fa] max-w-4xl">{item.org}</h1>

          <p className="type-body text-[#cbd5e1] max-w-3xl text-base sm:text-lg leading-relaxed">
            {item.introduction}
          </p>
        </section>

        {/* Hero Visual */}
        <section aria-label={`${item.org} visual`} className="border hairline bg-[#0b1120] p-2 sm:p-3">
          <div className="aspect-[16/10] w-full overflow-hidden bg-[#05070b]">
            <img
              src={item.image}
              alt={item.imageAlt}
              className={`w-full h-full ${
                item.imageFit === 'contain' ? 'object-contain p-4' : 'object-cover object-center'
              }`}
            />
          </div>
          <div className="pt-3 px-1 flex flex-wrap items-center justify-between gap-2 font-mono text-[10px] tracking-[0.16em] text-[#94a3b8] uppercase">
            <span>{item.org}</span>
            <span>
              {item.role} · {item.period}
            </span>
          </div>
        </section>

        {/* Structured Details */}
        <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {item.responsibilities.length > 0 ? (
            <div className="border hairline bg-[#0b1120] p-6 sm:p-8 space-y-5">
              <div className="border-b hairline pb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#19BFEF] uppercase">
                  ROLE & RESPONSIBILITIES
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#94a3b8]">
                  01
                </span>
              </div>
              <ul className="space-y-3">
                {item.responsibilities.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#cbd5e1] leading-relaxed font-light"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#19BFEF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}

          {item.contributions.length > 0 ? (
            <div className="border hairline bg-[#0b1120] p-6 sm:p-8 space-y-5">
              <div className="border-b hairline pb-3 flex items-center justify-between">
                <span className="font-mono text-[11px] tracking-[0.18em] text-[#19BFEF] uppercase">
                  CONTRIBUTIONS & CONTEXT
                </span>
                <span className="font-mono text-[10px] tracking-[0.16em] text-[#94a3b8]">
                  02
                </span>
              </div>
              <ul className="space-y-3">
                {item.contributions.map((point, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#cbd5e1] leading-relaxed font-light"
                  >
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#1677FF]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>

        {/* Previous / Next Experience Navigation */}
        <nav
          aria-label="Volunteering archive navigation"
          className="border-t hairline pt-10 space-y-6"
        >
          <div className="flex items-center justify-between font-mono text-[11px] tracking-[0.18em] text-[#94a3b8] uppercase">
            <span>EXPERIENCE ARCHIVE</span>
            <Link
              href="/#volunteering"
              className="inline-flex items-center gap-1.5 text-[#cbd5e1] hover:text-[#19BFEF] transition-colors"
            >
              <span>ALL VOLUNTEERING</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <Link
              href={`/volunteering/${prevItem.slug}`}
              className="group border hairline bg-[#0b1120] p-5 sm:p-6 space-y-2 transition-all duration-300 hover:-translate-y-0.5 hover:border-[#19BFEF]/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#19BFEF]"
            >
              <div className="flex items-center gap-2 font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase">
                <ArrowLeft className="w-3.5 h-3.5 text-[#19BFEF] transition-transform duration-300 group-hover:-translate-x-0.5" />
                <span>PREVIOUS EXPERIENCE</span>
              </div>
              <p className="font-display text-xl uppercase tracking-tight text-[#f5f7fa] group-hover:text-white transition-colors">
                {prevItem.org}
              </p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#19BFEF] uppercase">
                {prevItem.role} · {prevItem.period}
              </p>
            </Link>

            <Link
              href={`/volunteering/${nextItem.slug}`}
              className="group border hairline bg-[#0b1120] p-5 sm:p-6 space-y-2 md:text-right transition-all duration-300 hover:-translate-y-0.5 hover:border-[#19BFEF]/40 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#19BFEF]"
            >
              <div className="flex items-center md:justify-end gap-2 font-mono text-[10px] tracking-[0.18em] text-[#94a3b8] uppercase">
                <span>NEXT EXPERIENCE</span>
                <ArrowRight className="w-3.5 h-3.5 text-[#19BFEF] transition-transform duration-300 group-hover:translate-x-0.5" />
              </div>
              <p className="font-display text-xl uppercase tracking-tight text-[#f5f7fa] group-hover:text-white transition-colors">
                {nextItem.org}
              </p>
              <p className="font-mono text-[10px] tracking-[0.16em] text-[#19BFEF] uppercase">
                {nextItem.role} · {nextItem.period}
              </p>
            </Link>
          </div>
        </nav>
      </main>

      <BackToTop />
    </div>
  );
}
