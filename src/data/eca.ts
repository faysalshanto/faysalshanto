export interface EcaEntry {
  slug: string;
  title: string;
  category: string;
  teaser: string;
  coverImage: string;
  photos: { src: string; title: string }[];
}

export const ecaData: EcaEntry[] = [
  {
    slug: 'bubt-business-club',
    title: 'BUBT Business Club (BUBTBC)',
    category: 'Media & Publication Leadership',
    teaser: 'Leading media outreach, publication design, digital branding, and event promotions as Media & Publication Secretary.',
    coverImage: '/voice-of-business/Grand Finale.png',
    photos: [
      { src: '/voice-of-business/Grand Finale.png', title: 'Voice of Business — Grand Finale Stage Identity' },
      { src: '/voice-of-business/VOB - LOGO.png', title: 'Voice of Business — Official Brandmark' },
    ],
  },
  {
    slug: 'hult-prize-bubt',
    title: 'EF Hult Prize at BUBT',
    category: 'Associate Director of Marketing & Communication Wing (2026–27)',
    teaser: 'Progressed from 2025–26 Volunteer to Associate Director of Marketing & Communication Wing for the 2026–27 cycle, leading campaign strategy, creative direction, and event promotion.',
    coverImage: '/maglyn-1.jpg',
    photos: [],
  },
  {
    slug: 'leo-club-dhaka',
    title: 'Leo Club of Dhaka Century Plus',
    category: 'Treasurer & Social Service',
    teaser: 'Directing financial administration, health awareness seminars, and community welfare campaigns.',
    coverImage: '/maglyn-2.jpg',
    photos: [],
  },
  {
    slug: 'space-innovation-camp',
    title: 'Space Innovation Camp',
    category: 'Crew Facilitator',
    teaser: 'Facilitating crew logistics, STEM activity coordination, and youth participant mentorship.',
    coverImage: '/maglyn-1.jpg',
    photos: [],
  },
  {
    slug: 'bncc-cadet',
    title: 'Bangladesh National Cadet Corps (BNCC)',
    category: 'Cadet Sergeant & Drill 2IC',
    teaser: 'Leading drill instructions, tactical training camps, discipline building, and leadership development.',
    coverImage: '/maglyn-new-cover.png',
    photos: [],
  },
];
