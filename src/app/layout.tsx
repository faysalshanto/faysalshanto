import type { Metadata, Viewport } from "next";
import { Barlow_Condensed, Inter, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";

export const viewport: Viewport = {
  themeColor: "#05070b",
  colorScheme: "dark",
};

const barlowCondensed = Barlow_Condensed({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://faysalshanto.vercel.app"),
  title: "Faysal Ibne Safir Shanto — Finance, Business, Marketing & Digital Ventures",
  description:
    "Personal portfolio of Faysal Ibne Safir Shanto — BBA Finance student at Bangladesh University of Business and Technology (BUBT), CMO at Zyvora Creative, Founder of Study Abroad With Scholarship (SAWS) & Maglyn, and Student Leader.",
  keywords: [
    "Faysal Ibne Safir Shanto",
    "Faysal Shanto",
    "Finance",
    "Business Strategy",
    "Digital Marketing",
    "Zyvora Creative",
    "Study Abroad With Scholarship",
    "Maglyn",
    "BUBT Business Club",
    "EF Hult Prize at BUBT",
  ],
  authors: [{ name: "Faysal Ibne Safir Shanto", url: "https://faysalshanto.vercel.app" }],
  creator: "Faysal Ibne Safir Shanto",
  publisher: "Faysal Ibne Safir Shanto",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "https://faysalshanto.vercel.app",
  },
  openGraph: {
    title: "Faysal Ibne Safir Shanto — Personal Portfolio",
    description:
      "Finance Enthusiast, Digital Marketer, Entrepreneur & Student Leader. Personal portfolio of Faysal Ibne Safir Shanto.",
    url: "https://faysalshanto.vercel.app",
    siteName: "Faysal Ibne Safir Shanto",
    images: [
      {
        url: "/faysal-portrait-og.jpg",
        width: 1200,
        height: 630,
        alt: "Faysal Ibne Safir Shanto — Personal Portfolio",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Faysal Ibne Safir Shanto — Personal Portfolio",
    description:
      "Finance Enthusiast, Digital Marketer, Entrepreneur & Student Leader. Personal portfolio of Faysal Ibne Safir Shanto.",
    images: ["/faysal-portrait-og.jpg"],
  },
};

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "Faysal Ibne Safir Shanto",
  alternateName: ["Faysal Shanto", "Faysal Safir"],
  url: "https://faysalshanto.vercel.app",
  image: "https://faysalshanto.vercel.app/faysal-portrait-og.jpg",
  jobTitle: "CMO at Zyvora Creative | Founder at SAWS & Maglyn | BBA Finance Student",
  description:
    "Personal portfolio of Faysal Ibne Safir Shanto, a BBA student and finance enthusiast working across business, marketing, branding, entrepreneurship and digital ventures.",
  worksFor: [
    {
      "@type": "Organization",
      name: "Zyvora Creative",
      url: "https://zyvoracreative.com",
    },
    {
      "@type": "Organization",
      name: "Study Abroad With Scholarship (SAWS)",
      url: "https://saws-bd.vercel.app",
    },
    {
      "@type": "Organization",
      name: "Maglyn",
      url: "https://www.facebook.com/maglyn.official/",
    },
    {
      "@type": "Organization",
      name: "BUBT Business Club",
      url: "https://faysalshanto.vercel.app/voice-of-business",
    },
  ],
  alumniOf: {
    "@type": "CollegeOrUniversity",
    name: "Bangladesh University of Business and Technology (BUBT)",
  },
  sameAs: [
    "https://www.linkedin.com/in/faysal-ibne-safir-shanto/",
    "https://github.com/faysalshanto",
    "https://www.facebook.com/faysal.ibne.safir.shanto",
    "https://www.instagram.com/faysal_shanto_16/",
    "https://faysalshanto.vercel.app",
  ],
  knowsAbout: [
    "Finance",
    "Corporate Finance",
    "Business Strategy",
    "Digital Marketing",
    "Brand Strategy",
    "Entrepreneurship",
  ],
};

const structuredData = [
  personSchema,
  {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: "Faysal Ibne Safir Shanto",
    url: "https://faysalshanto.vercel.app",
    description:
      "Personal portfolio of Faysal Ibne Safir Shanto — Finance, Business, Marketing & Digital Ventures.",
    author: {
      "@type": "Person",
      name: "Faysal Ibne Safir Shanto",
    },
  },
  {
    "@context": "https://schema.org",
    "@type": "ProfilePage",
    mainEntity: {
      "@type": "Person",
      name: "Faysal Ibne Safir Shanto",
      url: "https://faysalshanto.vercel.app",
    },
  },
];

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${barlowCondensed.variable} ${inter.variable} ${jetbrainsMono.variable}`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData),
          }}
        />
      </head>
      <body className="bg-[#05070b] text-[#f5f7fa] font-sans antialiased selection:bg-[#1677FF] selection:text-white">
        {children}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
