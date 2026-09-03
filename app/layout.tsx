import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { ScrollTracker } from '@/components/layout/ScrollTracker';

export const metadata: Metadata = {
  title: 'Gayatri Rajpoot, M.Tech — Assistant Professor, Computer Science, UIET CSJMU Kanpur',
  description:
    'Academic faculty profile and research portfolio of Gayatri Rajpoot, M.Tech, Assistant Professor in Computer Science at UIET, Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur. Official research interests: Deep Learning, Machine Learning, AI, Data Structures & Algorithms.',
  keywords: [
    'Gayatri Rajpoot',
    'Assistant Professor',
    'Computer Science',
    'UIET',
    'CSJMU Kanpur',
    'Deep Learning',
    'Machine Learning',
    'Artificial Intelligence',
    'Data Structures',
  ],
  authors: [{ name: 'Gayatri Rajpoot' }],
  metadataBase: new URL('http://localhost:8000'),
  openGraph: {
    title: 'Gayatri Rajpoot, M.Tech — Assistant Professor, Computer Science, UIET CSJMU Kanpur',
    description:
      'Academic faculty portfolio for Gayatri Rajpoot at Chhatrapati Shahu Ji Maharaj University, Kanpur.',
    type: 'profile',
    url: 'https://csjmu.ac.in/all-faculty/gayatri-rajpoot/',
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
      <body className="bg-obsidian-base text-charcoal-ink font-editorial-sans antialiased selection:bg-telemetry-cerulean selection:text-white">
        {/* Accessibility Skip Link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-telemetry-cyan focus:text-obsidian-base focus:font-mono-archive focus:text-xs focus:font-semibold focus:shadow-lg"
        >
          Skip to main academic content
        </a>

        <ScrollTracker />
        <Header />
        <main id="main-content">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
