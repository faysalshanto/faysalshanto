export interface ExperienceItem {
  id: string;
  order: string;
  role: string;
  org: string;
  domain?: string;
  period: string;
  status: 'CURRENT' | 'PAST';
  focus: string[];
  summary: string;
}

export interface LeadershipItem {
  id: string;
  role: string;
  org: string;
  period: string;
  status: 'CURRENT' | 'PAST';
  focus: string[];
  summary: string;
  caseStudyHref?: string;
}

export interface VolunteeringItem {
  id: string;
  slug: string;
  org: string;
  role: string;
  category: string;
  period: string;
  location?: string;
  summary: string;
  introduction: string;
  responsibilities: string[];
  contributions: string[];
  image: string;
  imageAlt: string;
  imageFit?: 'cover' | 'contain';
}

export interface VentureItem {
  id: string;
  index: string;
  name: string;
  shortName?: string;
  role: string;
  tagline?: string;
  domain?: string;
  status: string;
  positioning: string;
  focus: string[];
  links: { label: string; href: string }[];
  images?: { src: string; alt: string; caption?: string }[];
}

export interface ProjectItem {
  number: string;
  id: string;
  title: string;
  category: string;
  year: string;
  role: string;
  description: string;
  previewImage?: string;
  brandMark?: string;
  domainLabel?: string;
  href?: string;
  external?: boolean;
  actionLabel: 'VIEW' | 'EXPLORE' | 'OPEN';
}

export interface CreativeWorkItem {
  id: string;
  org: string;
  title: string;
  role: string;
  category: 'BRANDING' | 'CAMPAIGNS' | 'SOCIAL' | 'EVENT' | 'PRINT' | 'DIGITAL' | 'PRODUCT';
  description: string;
  image: string;
  href?: string;
}

export interface SkillCategory {
  id: string;
  label: string;
  code: string;
  skills: string[];
}

export const SITE_IDENTITY = {
  name: 'Faysal Ibne Safir Shanto',
  shortName: 'FAYSAL',
  location: 'DHAKA, BANGLADESH',
  campus: 'Bangladesh University of Business and Technology (BUBT), Rupnagar, Mirpur-2, Dhaka-1216',
  email: 'faysal.shanto.official@gmail.com',
  descriptor: 'Finance Enthusiast | Digital Marketer | Entrepreneur | Student Leader',
  heroCopy:
    'A finance-focused business student building brands, communities and digital ventures at the intersection of business, creativity and technology.',
  socials: [
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/faysal-ibne-safir-shanto/',
    },
    {
      label: 'GitHub',
      href: 'https://github.com/faysalshanto',
    },
    {
      label: 'Medium',
      href: 'https://medium.com/@faysalshanto/bangladeshs-next-economic-opportunity-is-hiding-in-its-problems-f365d31768db',
    },
    {
      label: 'Facebook',
      href: 'https://www.facebook.com/faysal.ibne.safir.shanto',
    },
    {
      label: 'Instagram',
      href: 'https://www.instagram.com/faysal_shanto_16/',
    },
  ],
};

export const ACADEMIC_PROFILE = {
  degree: 'BBA',
  institution: 'Bangladesh University of Business and Technology (BUBT)',
  direction: 'Finance',
  interests: [
    'Corporate Finance',
    'Investment Management',
    'Financial Analysis',
    'Business Strategy',
    'Marketing',
    'Entrepreneurship',
  ],
  futureGoals: [
    {
      label: 'CFA Preparation',
      note: 'Future professional qualification goal',
    },
    {
      label: 'MBA / Higher Studies Abroad',
      note: 'Future academic direction',
    },
  ],
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'zyvora-creative',
    order: '01',
    role: 'Chief Marketing Officer (CMO)',
    org: 'Zyvora Creative',
    domain: 'https://zyvoracreative.com',
    period: '2026 – Present',
    status: 'CURRENT',
    focus: ['Brand Strategy', 'Marketing', 'Creative Direction', 'Digital Growth', 'Business Development'],
    summary:
      'Leading brand strategy, creative direction, digital growth, and business development across branding, creative production, websites, and digital experiences.',
  },
  {
    id: 'saws',
    order: '02',
    role: 'Founder',
    org: 'Study Abroad With Scholarship (SAWS)',
    domain: 'https://saws-bd.vercel.app',
    period: '2026 – Present',
    status: 'CURRENT',
    focus: ['Scholarship Information', 'Study Abroad', 'Educational Resources', 'Application Guidance', 'Global Education'],
    summary:
      'Building an independent educational information and guidance platform helping students discover scholarship opportunities, understand eligibility, and navigate official application pathways.',
  },
  {
    id: 'maglyn',
    order: '03',
    role: 'Founder & Marketing Strategist',
    org: 'Maglyn',
    domain: 'https://www.facebook.com/maglyn.official/',
    period: '2026 – Present',
    status: 'CURRENT',
    focus: ['Brand Building', 'Product Development', 'Creative Strategy', 'Digital Marketing', 'Personalized Magazine Products'],
    summary:
      'Founded and directing a personalized magazine keepsake brand ("Give Your Memories A Cover.") — overseeing product development, creative strategy, and digital marketing.',
  },
  {
    id: 'flowmingo-ai',
    order: '04',
    role: 'Sales Growth Business Partner',
    org: 'Flowmingo AI',
    period: 'Jun 2026 – Present',
    status: 'CURRENT',
    focus: ['AI Product Adoption', 'Sales Growth', 'Business Development', 'Growth Strategy'],
    summary:
      'Driving adoption of AI-native interview platforms, regional sales growth, and business development partnerships.',
  },
  {
    id: '10-minute-school',
    order: '05',
    role: 'Core Campus Ambassador Manager',
    org: '10 Minute School',
    period: 'Aug 2022 – Present',
    status: 'CURRENT',
    focus: ['Campus Community', 'Ambassador Management', 'Student Acquisition', 'Brand Awareness'],
    summary:
      'Managing nationwide campus ambassador networks, driving student acquisition, and strengthening campus brand awareness.',
  },
  {
    id: 'bubt-cgo',
    order: '06',
    role: 'Media & Marketing Coordinator',
    org: 'BUBT Career Guidance Office',
    period: 'Feb 2026 – Present',
    status: 'CURRENT',
    focus: ['Media', 'Marketing', 'Content', 'Promotional Communication', 'Event Branding', 'Digital Campaigns'],
    summary:
      'Coordinating media outreach, promotional communication, event branding, and digital campaigns for university career initiatives.',
  },
  {
    id: 'elevetr-ai',
    order: '07',
    role: 'Social Media & Marketing Intern',
    org: 'Elevetr AI',
    period: 'Jun 2026 – Dec 2026',
    status: 'PAST',
    focus: ['Digital Marketing', 'Content Strategy', 'Community Growth', 'Brand Communication'],
    summary:
      'Contributed to digital marketing campaigns, content strategy, community growth, and brand communication.',
  },
  {
    id: 'global-pathway-hub',
    order: '08',
    role: 'Head of Marketing',
    org: 'Global Pathway Hub',
    period: '2025 – 2026',
    status: 'PAST',
    focus: ['Digital Marketing', 'Student Recruitment', 'Brand Growth'],
    summary:
      'Executed digital marketing strategies supporting student recruitment and brand growth during the 2025–2026 tenure.',
  },
];

export const HULT_PROGRESSION = {
  past: {
    cycle: '2025–26',
    role: 'Volunteer',
    org: 'Hult Prize at BUBT',
    status: 'PAST VOLUNTEERING',
    description:
      'Supported entrepreneurship programs, team activities, campus events, and on-ground program execution during the 2025–26 cycle.',
  },
  current: {
    cycle: '2026–27',
    role: 'Associate Director of Marketing & Communication Wing',
    org: 'EF Hult Prize at BUBT',
    status: 'CURRENT LEADERSHIP',
    focus: [
      'Marketing',
      'Communication',
      'Campaign Strategy',
      'Creative Direction',
      'Event Promotion',
      'Brand Communication',
      'Digital Content',
      'Team Coordination',
    ],
    description:
      'Directing marketing, communication, campaign strategy, creative direction, digital content, and team coordination for the 2026–27 cycle.',
  },
};

export const LEADERSHIP_ROLES: LeadershipItem[] = [
  {
    id: 'bubtbc',
    role: 'Media & Publication Secretary',
    org: 'BUBT Business Club (BUBTBC)',
    period: '2026 – Present',
    status: 'CURRENT',
    focus: ['Visual Strategy', 'Brand Identity', 'Digital Promotion', 'Event Campaigns', 'Print Collaterals', 'Publication'],
    summary:
      'Directing visual strategy, brand identity, digital promotion, event campaigns, and print collaterals for flagship initiatives including Voice of Business.',
    caseStudyHref: '/voice-of-business',
  },
  {
    id: 'ef-hult-prize',
    role: 'Associate Director of Marketing & Communication Wing',
    org: 'EF Hult Prize at BUBT',
    period: '2026–27',
    status: 'CURRENT',
    focus: ['Campaign Strategy', 'Creative Direction', 'Event Promotion', 'Brand Communication', 'Team Coordination'],
    summary:
      'Leading the Marketing & Communication Wing for the 2026–27 cycle, overseeing campaign strategy, digital content, and event promotion.',
    caseStudyHref: '/eca/hult-prize-bubt',
  },
  {
    id: 'leo-club',
    role: 'Treasurer',
    org: 'Leo Club of Dhaka Century Plus',
    period: '2026–27',
    status: 'CURRENT',
    focus: ['Financial Administration', 'Community Service', 'Social Welfare'],
    summary:
      'Managing club financial administration alongside community service and awareness initiatives, including health awareness seminars.',
    caseStudyHref: '/eca/leo-club-dhaka',
  },
  {
    id: 'cgo-leadership',
    role: 'Media & Marketing Coordinator',
    org: 'BUBT Career Guidance Office',
    period: 'Feb 2026 – Present',
    status: 'CURRENT',
    focus: ['Media', 'Promotional Communication', 'Event Branding', 'Digital Campaigns'],
    summary:
      'Managing media communication, event branding, and digital campaigns connecting students with career opportunities.',
  },
  {
    id: 'space-innovation-camp',
    role: 'Crew Facilitator',
    org: 'Space Innovation Camp',
    period: '2026 – Present',
    status: 'CURRENT',
    focus: ['Crew Coordination', 'Participant Management', 'STEM Facilitation'],
    summary:
      'Facilitating participant teams, crew coordination, and STEM activity execution.',
    caseStudyHref: '/eca/space-innovation-camp',
  },
  {
    id: 'bncc',
    role: 'Cadet Sergeant & Drill 2IC',
    org: 'Bangladesh National Cadet Corps (BNCC)',
    period: '2023 – 2024',
    status: 'PAST',
    focus: ['Drill Instruction', 'Discipline', 'Cadet Leadership'],
    summary:
      'Served as Cadet Sergeant & Drill 2IC, leading drill training, discipline building, and team-based cadet programs.',
    caseStudyHref: '/eca/bncc-cadet',
  },
];

export const VOLUNTEERING_ITEMS: VolunteeringItem[] = [
  {
    id: 'hult-25-26',
    slug: 'hult-prize-at-bubt',
    org: 'Hult Prize at BUBT',
    role: 'Volunteer',
    category: 'Campus Entrepreneurship',
    period: '2025–2026',
    location: 'BUBT, Dhaka',
    summary: 'Supported campus entrepreneurship programs, team activities, and event execution.',
    introduction:
      'Volunteered with Hult Prize at BUBT to support campus entrepreneurship initiatives, participant team activities, and on-ground event execution.',
    responsibilities: [
      'Supported campus entrepreneurship programs and participant team activities',
      'Assisted with on-ground event execution and session coordination',
    ],
    contributions: [
      'Contributed to the smooth execution of campus-level Hult Prize activities at BUBT',
    ],
    image: '/images/volunteering/hult-prize-bubt.webp',
    imageAlt: 'Speaker presenting on stage at a campus entrepreneurship pitch event',
    imageFit: 'cover',
  },
  {
    id: 'basis-forum',
    slug: 'basis-students-forum',
    org: "BASIS Students' Forum",
    role: 'Volunteer & Coordinator',
    category: 'Technology & Industry',
    period: '2025 – Present',
    location: 'Dhaka, Bangladesh',
    summary: 'Coordinated technology-focused programs and industry engagement workshops.',
    introduction:
      "Serving as Volunteer & Coordinator with BASIS Students' Forum, supporting technology-focused student programs and industry engagement workshops.",
    responsibilities: [
      'Coordinated technology-focused student programs and campus sessions',
      'Supported industry engagement workshops and participant coordination',
    ],
    contributions: [
      'Helped connect student participation with technology and industry-focused initiatives',
    ],
    image: '/images/volunteering/basis-students-forum.webp',
    imageAlt: 'Students collaborating on laptops during a technology workshop',
    imageFit: 'cover',
  },
  {
    id: 'icpc-2025',
    slug: 'icpc-asia-dhaka-regional-contest-2025',
    org: 'ICPC Asia Dhaka Regional Contest 2025',
    role: 'Volunteer',
    category: 'Competitive Programming',
    period: '2025',
    location: 'Dhaka, Bangladesh',
    summary: 'Supported contest operations, delegate coordination, and event management.',
    introduction:
      'Volunteered and participated at the ICPC Asia Dhaka Regional Contest 2025, supporting contest operations, delegate coordination, technical setup, and official event management.',
    responsibilities: [
      'Supported contest operations and official event management',
      'Assisted with delegate coordination and technical setup',
    ],
    contributions: [
      'Contributed to orderly contest logistics and participant support during the 2025 Dhaka Regional Contest',
    ],
    image: '/images/volunteering/icpc-dhaka-2025.webp',
    imageAlt: 'Programming code displayed on a dark monitor during a coding contest',
    imageFit: 'cover',
  },
  {
    id: 'leo-service',
    slug: 'leo-club-of-dhaka-century-plus',
    org: 'Leo Club of Dhaka Century Plus',
    role: 'Community Service',
    category: 'Community Welfare',
    period: '2026 – Present',
    location: 'Dhaka, Bangladesh',
    summary: 'Community welfare campaigns including health and awareness seminars.',
    introduction:
      "Engaged in community welfare and social impact initiatives with Leo Club of Dhaka Century Plus, including health and awareness outreach such as the Women's Reproductive Health & Infertility Awareness Seminar.",
    responsibilities: [
      'Supported community welfare campaigns and public outreach activities',
      "Assisted in organizing health and awareness seminars including the Women's Reproductive Health & Infertility Awareness Seminar",
    ],
    contributions: [
      'Contributed to community-focused health awareness and social welfare engagement',
    ],
    image: '/images/volunteering/leo-club-dhaka.webp',
    imageAlt: 'Healthcare outreach visual representing community health and awareness seminars',
    imageFit: 'cover',
  },
  {
    id: 'space-camp-vol',
    slug: 'space-innovation-camp',
    org: 'Space Innovation Camp',
    role: 'Crew Facilitator',
    category: 'Youth STEM & Space',
    period: '2026 – Present',
    location: 'Dhaka, Bangladesh',
    summary: 'Youth STEM activity facilitation and crew logistics.',
    introduction:
      'Serving as Crew Facilitator at Space Innovation Camp, supporting youth STEM activity facilitation, participant guidance, and crew logistics.',
    responsibilities: [
      'Facilitated youth STEM and space-themed learning activities',
      'Supported crew logistics and on-site session coordination',
    ],
    contributions: [
      'Helped deliver structured STEM engagement experiences for participating youth',
    ],
    image: '/images/volunteering/space-innovation-camp.webp',
    imageAlt: 'Space rocket launch representing youth STEM and space innovation activities',
    imageFit: 'cover',
  },
  {
    id: 'bncc-vol',
    slug: 'bangladesh-national-cadet-corps-bncc',
    org: 'Bangladesh National Cadet Corps (BNCC)',
    role: 'Cadet Leadership / Training',
    category: 'Cadet Leadership',
    period: '2023 – 2024',
    location: 'Bangladesh',
    summary: 'Military-style training, drills, and discipline development.',
    introduction:
      'Participated in Bangladesh National Cadet Corps (BNCC) cadet training, focusing on military-style drills, discipline development, and structured team leadership.',
    responsibilities: [
      'Completed structured military-style drills and cadet training',
      'Practiced squad discipline, formation standards, and leadership fundamentals',
    ],
    contributions: [
      'Developed foundational discipline, resilience, and team coordination through cadet service',
    ],
    image: '/images/volunteering/bncc-cadet.webp',
    imageAlt: 'Uniformed cadets standing in disciplined parade formation',
    imageFit: 'cover',
  },
];

export const VENTURES: VentureItem[] = [
  {
    id: 'zyvora',
    index: '01',
    name: 'ZYVORA CREATIVE',
    role: 'Chief Marketing Officer (CMO)',
    domain: 'zyvoracreative.com',
    status: 'ACTIVE VENTURE',
    positioning:
      'A full-scope creative and digital growth studio working across branding, creative production, digital marketing, websites, digital experiences and growth.',
    focus: ['Brand Strategy', 'Creative Production', 'Digital Marketing', 'Websites & Digital Experiences', 'Growth'],
    links: [{ label: 'Visit zyvoracreative.com', href: 'https://zyvoracreative.com' }],
  },
  {
    id: 'saws',
    index: '02',
    name: 'STUDY ABROAD WITH SCHOLARSHIP',
    shortName: 'SAWS',
    role: 'Founder',
    domain: 'saws-bd.vercel.app',
    status: 'INDEPENDENT PLATFORM',
    positioning:
      'An independent educational information and guidance platform focused on helping students discover scholarship opportunities, understand eligibility, prepare applications and navigate official application pathways.',
    focus: ['Scholarship Discovery', 'Eligibility Clarity', 'Application Guidance', 'Global Education Resources'],
    links: [{ label: 'Explore SAWS', href: 'https://saws-bd.vercel.app' }],
  },
  {
    id: 'maglyn',
    index: '03',
    name: 'MAGLYN',
    role: 'Founder & Marketing Strategist',
    tagline: 'Give Your Memories A Cover.',
    status: 'PERSONALIZED KEEPSAKE BRAND',
    positioning:
      'A personalized magazine keepsake brand transforming photographs, stories, and milestones into printed editorial covers.',
    focus: ['Brand Building', 'Product Development', 'Creative Strategy', 'Digital Marketing', 'Personalized Magazine Products'],
    links: [
      { label: 'Facebook', href: 'https://www.facebook.com/maglyn.official/' },
      { label: 'Instagram', href: 'https://www.instagram.com/maglyn.official' },
    ],
    images: [
      { src: '/maglyn-new-cover.png', alt: 'Maglyn Signature Issue', caption: 'Signature Issue' },
      { src: '/maglyn-cover-puspo.png', alt: 'Maglyn Puspo Edition', caption: 'Puspo Edition' },
      { src: '/maglyn-2.jpg', alt: 'Maglyn Stories & Memories', caption: 'Stories & Memories' },
      { src: '/maglyn-1.jpg', alt: 'Maglyn Print Collection', caption: 'Print Collection' },
    ],
  },
];

export const PROJECTS: ProjectItem[] = [
  {
    number: '01',
    id: 'maglyn-project',
    title: 'MAGLYN',
    category: 'VENTURE / PRODUCT',
    year: '2026',
    role: 'Founder & Marketing Strategist',
    description: 'Personalized magazine keepsake brand built around the line: "Give Your Memories A Cover."',
    previewImage: '/maglyn-new-cover.png',
    href: 'https://www.facebook.com/maglyn.official/',
    external: true,
    actionLabel: 'OPEN',
  },
  {
    number: '02',
    id: 'zyvora-project',
    title: 'ZYVORA CREATIVE',
    category: 'CREATIVE & GROWTH STUDIO',
    year: '2026',
    role: 'Chief Marketing Officer',
    description: 'Full-scope creative and digital growth studio across branding, creative production, websites, and growth.',
    previewImage: '/images/zyvora-creative.webp',
    href: 'https://zyvoracreative.com',
    external: true,
    actionLabel: 'OPEN',
  },
  {
    number: '03',
    id: 'saws-project',
    title: 'STUDY ABROAD WITH SCHOLARSHIP',
    category: 'EDTECH / GUIDANCE PLATFORM',
    year: '2026',
    role: 'Founder',
    description: 'Independent educational resource helping students discover scholarships and navigate official application pathways.',
    previewImage: '/images/saws-education.webp',
    href: 'https://saws-bd.vercel.app',
    external: true,
    actionLabel: 'OPEN',
  },
  {
    number: '04',
    id: 'vob-bubtbc',
    title: 'BUBT BUSINESS CLUB — VOICE OF BUSINESS',
    category: 'BRAND IDENTITY / 27 ASSETS',
    year: '2026',
    role: 'Media & Publication Secretary',
    description: 'Complete visual identity, stage backdrops, print collaterals, and digital campaign architecture for Voice of Business.',
    previewImage: '/voice-of-business/Grand Finale.png',
    href: '/voice-of-business',
    external: false,
    actionLabel: 'VIEW',
  },
  {
    number: '05',
    id: 'hult-prize-project',
    title: 'EF HULT PRIZE AT BUBT',
    category: 'LEADERSHIP / CAMPAIGN',
    year: '2026–27',
    role: 'Associate Director of Marketing & Communication Wing',
    description: 'Campaign strategy, creative direction, and digital communication for social entrepreneurship at BUBT.',
    previewImage: '/images/hult-prize.webp',
    href: '/eca/hult-prize-bubt',
    external: false,
    actionLabel: 'EXPLORE',
  },
  {
    number: '06',
    id: 'gallery-project',
    title: 'VISUAL & PRINT ARCHIVE',
    category: 'CREATIVE DIRECTION',
    year: '2025–26',
    role: 'Visual Strategist & Designer',
    description: 'Curated archive of personalized print editions, stage graphics, and organizational visual systems.',
    previewImage: '/maglyn-1.jpg',
    href: '/gallery',
    external: false,
    actionLabel: 'VIEW',
  },
];

export const CREATIVE_WORKS: CreativeWorkItem[] = [
  {
    id: 'cw-vob-finale',
    org: 'BUBT Business Club',
    title: 'Voice of Business — Grand Finale & Stage System',
    role: 'Media & Publication Secretary',
    category: 'EVENT',
    description: 'End-to-end stage backdrops, invitation cards, SDG theme visuals, and winner cards (27 production assets).',
    image: '/voice-of-business/Grand Finale.png',
    href: '/voice-of-business',
  },
  {
    id: 'cw-vob-logo',
    org: 'BUBT Business Club',
    title: 'Voice of Business — Master Brandmark',
    role: 'Lead Visual Strategist',
    category: 'BRANDING',
    description: 'Core competition identity system unifying digital announcements, print standees, and stage screens.',
    image: '/voice-of-business/VOB - LOGO.png',
    href: '/voice-of-business',
  },
  {
    id: 'cw-maglyn-sig',
    org: 'Maglyn',
    title: 'Maglyn Signature Print Edition',
    role: 'Founder & Creative Director',
    category: 'PRODUCT',
    description: 'Editorial cover layout and physical keepsake magazine direction — Give Your Memories A Cover.',
    image: '/maglyn-new-cover.png',
  },
  {
    id: 'cw-maglyn-puspo',
    org: 'Maglyn',
    title: 'Maglyn Puspo Special Edition',
    role: 'Founder & Creative Director',
    category: 'PRINT',
    description: 'Bespoke portrait magazine cover composition designed for personal milestone keepsakes.',
    image: '/maglyn-cover-puspo.png',
  },
  {
    id: 'cw-vob-panel',
    org: 'BUBT Business Club',
    title: 'Panel Discussion & Speaker Series',
    role: 'Media & Publication Secretary',
    category: 'CAMPAIGNS',
    description: 'Speaker announcement suite, panel discussion banners, and registration urgency creatives.',
    image: '/voice-of-business/VOB - Panel Discussion Poster.png',
    href: '/voice-of-business',
  },
  {
    id: 'cw-vob-round1',
    org: 'BUBT Business Club',
    title: 'Macroeconomic Case Release Visual',
    role: 'Media & Publication Secretary',
    category: 'SOCIAL',
    description: 'Round 1 competition brief creative analyzing geopolitical and macroeconomic impacts.',
    image: '/voice-of-business/VOB - Round 1.png',
    href: '/voice-of-business',
  },
];

export const NASA_ACHIEVEMENT = {
  title: 'GALACTIC TEAM MEMBER',
  event: '2026 NASA Space Apps Challenge',
  date: 'November 14–15, 2026',
  recipient: 'Faysal Ibne Safir Shanto',
  citation:
    'The 2026 NASA Space Apps Challenge presented this certificate for outstanding participation and efforts to address challenges faced on Earth and in space.',
  signerName: 'Dr. Marc Kuchner',
  signerTitle: 'Program Scientist, NASA Space Apps Challenge',
};

export const ACHIEVEMENTS = [
  {
    id: 'nasa-2026',
    title: 'Galactic Team Member',
    org: '2026 NASA Space Apps Challenge',
    period: 'Nov 14–15, 2026',
    note: 'Recognized for outstanding participation and efforts to address challenges faced on Earth and in space.',
  },
  {
    id: 'pitch-battle',
    title: 'Pitch Battle Champion',
    org: 'Team Elite',
    period: '2025',
    note: 'Champion of the Pitch Battle competition with Team Elite.',
  },
  {
    id: 'tech-fusion',
    title: '2nd Runner Up',
    org: 'Ad Making Challenge — Tech Fusion Fest',
    period: '2025',
    note: 'Recognized in the Ad Making Challenge at Tech Fusion Fest.',
  },
  {
    id: 'bncc-drill',
    title: 'Drill Champion & 2IC',
    org: 'BNCC Training Camps',
    period: '2023–2024',
    note: 'Awarded Drill Champion and served as Drill 2IC during Bangladesh National Cadet Corps training camps.',
  },
];

export const SKILL_MATRIX: SkillCategory[] = [
  {
    id: 'finance-business',
    label: 'Finance & Business',
    code: '01 / FIN-STRAT',
    skills: [
      'Financial Analysis',
      'Corporate Finance',
      'Business Strategy',
      'Entrepreneurship',
      'Market Research',
    ],
  },
  {
    id: 'marketing-growth',
    label: 'Marketing & Growth',
    code: '02 / GROWTH',
    skills: [
      'Digital Marketing',
      'Social Media Strategy',
      'Brand Strategy',
      'Content Strategy',
      'Campaign Planning',
    ],
  },
  {
    id: 'creative',
    label: 'Creative',
    code: '03 / DIRECTION',
    skills: [
      'Graphic Design',
      'Visual Communication',
      'Creative Direction',
      'Presentation Design',
      'Video Content',
    ],
  },
  {
    id: 'technology-ai',
    label: 'Technology & AI',
    code: '04 / WORKFLOWS',
    skills: [
      'AI-Assisted Workflows',
      'Digital Tools',
      'Automation',
      'Web & Technology Awareness',
    ],
  },
];
