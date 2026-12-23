import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';

export const metadata: Metadata = {
  title: 'Gayatri Rajpoot — Assistant Professor, CSJMU Kanpur | Academic Portfolio',
  description:
    'Academic portfolio of Gayatri Rajpoot, M.Tech, Assistant Professor in Computer Science at UIET, Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur. Research in Explainable AI (XAI), CNN-Transformer & MobileNetV3 architectures, healthcare & solar fault diagnostics, AI Agents, and Generative AI.',
  keywords: [
    'Gayatri Rajpoot',
    'Assistant Professor',
    'Computer Science',
    'UIET',
    'CSJMU Kanpur',
    'Explainable AI',
    'XAI',
    'CNN-Transformer',
    'MobileNetV3',
    'Solar Fault Diagnostics',
    'Oral Cancer Detection',
    'AI Agents',
    'Generative AI',
    'Deep Learning',
    'Machine Learning',
  ],
  authors: [{ name: 'Gayatri Rajpoot' }],
  icons: {
    icon: [{ url: '/icons/gr-monogram.svg', type: 'image/svg+xml' }],
    shortcut: '/icons/gr-monogram.svg',
  },
  openGraph: {
    title: 'Gayatri Rajpoot, M.Tech — Assistant Professor, UIET CSJMU Kanpur',
    description:
      'Research publications, conference presentations, TCS APEX recognition, FDPs, and verified academic credentials of Gayatri Rajpoot at Chhatrapati Shahu Ji Maharaj University, Kanpur.',
    type: 'profile',
    url: 'https://csjmu.ac.in/all-faculty/gayatri-rajpoot/',
    images: [
      {
        url: '/images/gayatri-rajpoot-portrait.jpg',
        width: 800,
        height: 800,
        alt: 'Gayatri Rajpoot, Assistant Professor, UIET CSJMU Kanpur',
      },
    ],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <head>
        {/*
          Font loading strategy (Phase 02):
          next/font/google migration was evaluated, but external font fetching
          is blocked (HTTP 403) in this offline build environment. Preserving
          standard Google Fonts links; CSS variables in app/globals.css serve
          as the swap point when building with network access.
        */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Hanken+Grotesk:ital,wght@0,300..700;1,300..700&family=JetBrains+Mono:wght@300;400;500;600&family=Newsreader:ital,opsz,wght@0,6..72,200..800;1,6..72,200..800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-bg-primary text-ink-primary font-editorial-sans antialiased selection:bg-accent-primary selection:text-white">
        {/* Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:rounded-subtle focus:bg-accent-primary focus:text-white focus:font-editorial-sans focus:text-meta focus:font-semibold focus:shadow-lg"
        >
          Skip to main academic content
        </a>

        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
