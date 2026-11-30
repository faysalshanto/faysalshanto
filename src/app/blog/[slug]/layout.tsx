import type { Metadata } from 'next';
import { blogPosts } from '@/data/blog';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[0];
  const url = `https://faysalshanto.vercel.app/blog/${post.slug}`;

  return {
    title: `${post.title} | Faysal Ibne Safir Shanto`,
    description: post.subtitle,
    authors: [{ name: 'Faysal Ibne Safir Shanto', url: 'https://faysalshanto.vercel.app/' }],
    alternates: { canonical: url },
    openGraph: {
      title: `${post.title} | Faysal Ibne Safir Shanto`,
      description: post.subtitle,
      url,
      type: 'article',
      publishedTime: post.dateISO,
      authors: ['Faysal Ibne Safir Shanto'],
      images: [
        {
          url: post.coverImage,
          width: 1200,
          height: 800,
          alt: post.coverAlt,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | Faysal Ibne Safir Shanto`,
      description: post.subtitle,
      images: [post.coverImage],
    },
  };
}

export default async function BlogArticleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug) || blogPosts[0];

  const articleSchema = {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.subtitle,
    image: `https://faysalshanto.vercel.app${post.coverImage}`,
    datePublished: post.dateISO,
    dateModified: post.dateISO,
    author: {
      '@type': 'Person',
      name: 'Faysal Ibne Safir Shanto',
      url: 'https://faysalshanto.vercel.app/',
      sameAs: ['https://medium.com/@faysalshanto'],
    },
    publisher: {
      '@type': 'Person',
      name: 'Faysal Ibne Safir Shanto',
      url: 'https://faysalshanto.vercel.app/',
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `https://faysalshanto.vercel.app/blog/${post.slug}`,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      {children}
    </>
  );
}
