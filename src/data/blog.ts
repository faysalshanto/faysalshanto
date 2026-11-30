export interface BlogPost {
  id: number;
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  date: string;
  dateISO: string;
  readingTime: string;
  excerpt: string;
  coverImage: string;
  coverAlt: string;
  mediumUrl: string;
  featured: boolean;
  topics: string[];
}

export const MEDIUM_PROFILE_URL = 'https://medium.com/@faysalshanto';

export const blogPosts: BlogPost[] = [
  {
    id: 1,
    slug: 'hiring-is-broken-can-ai-fix-it',
    title: 'Hiring Is Broken. Can AI Fix It?',
    subtitle:
      'How Elevetr AI is rethinking recruitment through AI, automation, and human judgment',
    category: 'AI / Startups / Innovation',
    date: 'Aug 25, 2026',
    dateISO: '2026-08-25',
    readingTime: '14 min read',
    excerpt:
      'How Elevetr AI is rethinking recruitment through AI, automation, and human judgment — examining hiring friction, career infrastructure, and human-AI collaboration.',
    coverImage: '/images/hiring-ai.webp',
    coverAlt: 'Minimalist technology workspace representing AI-assisted recruitment and future of work',
    mediumUrl:
      'https://medium.com/@faysalshanto/hiring-is-broken-can-ai-fix-it-2aa72b44f4d0',
    featured: true,
    topics: [
      'AI',
      'Recruitment',
      'Startups',
      'Innovation',
      'Hiring',
      'Career infrastructure',
      'Human-AI collaboration',
      'Bangladesh employment ecosystem',
    ],
  },
  {
    id: 2,
    slug: 'bangladesh-next-economic-opportunity',
    title: 'Bangladesh’s Next Economic Opportunity Is Hiding in Its Problems',
    subtitle:
      'Why startups, innovation, and digital platforms could turn Bangladesh’s everyday problems into global businesses',
    category: 'Bangladesh / Economy / Startups',
    date: 'Aug 25, 2026',
    dateISO: '2026-08-25',
    readingTime: '16 min read',
    excerpt:
      'Why startups, innovation, and digital platforms could turn Bangladesh’s everyday problems into global businesses.',
    coverImage: '/images/bangladesh-economy.webp',
    coverAlt: 'Dhaka urban skyline at dusk representing Bangladesh’s evolving economic landscape',
    mediumUrl:
      'https://medium.com/@faysalshanto/bangladeshs-next-economic-opportunity-is-hiding-in-its-problems-f365d31768db',
    featured: true,
    topics: [
      'Bangladesh economy',
      'Startups',
      'Innovation',
      'Digital platforms',
      'Entrepreneurship',
      'Business opportunities',
      'Technology',
      'Economic development',
      'Global expansion',
    ],
  },
];
