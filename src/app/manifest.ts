import type { MetadataRoute } from 'next';

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: 'Faysal Ibne Safir Shanto — Personal Portfolio',
    short_name: 'Faysal Shanto',
    description:
      'Personal portfolio of Faysal Ibne Safir Shanto — Finance Enthusiast, Digital Marketer, Entrepreneur & Student Leader.',
    start_url: '/',
    display: 'standalone',
    background_color: '#05070b',
    theme_color: '#1677FF',
    icons: [
      {
        src: '/icon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        src: '/icon-512.png',
        sizes: '512x512',
        type: 'image/png',
      },
    ],
  };
}
