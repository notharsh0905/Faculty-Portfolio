import type { Metadata } from 'next';
import './globals.css';
import { fontVariablesClass } from './fonts';
import { SiteShell } from '@/components/layout/SiteShell';

export const metadata: Metadata = {
  title: 'Gayatri Rajpoot — Assistant Professor, CSJMU Kanpur | Academic Portfolio',
  description:
    'Academic portfolio of Gayatri Rajpoot, PhD, Assistant Professor in Computer Science at UIET, Chhatrapati Shahu Ji Maharaj University (CSJMU), Kanpur. Research in Deep Learning, Machine Learning, Artificial Intelligence, Computer Vision, Explainable AI (XAI), CNN-Transformer & MobileNetV3 architectures, healthcare & solar fault diagnostics, AI Agents, and Generative AI.',
  keywords: [
    'Gayatri Rajpoot',
    'Assistant Professor',
    'Computer Science',
    'UIET',
    'CSJMU Kanpur',
    'Computer Vision',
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
    'Artificial Intelligence',
  ],
  authors: [{ name: 'Gayatri Rajpoot' }],
  icons: {
    icon: [{ url: '/icons/gr-monogram.svg', type: 'image/svg+xml' }],
    shortcut: '/icons/gr-monogram.svg',
  },
  openGraph: {
    title: 'Gayatri Rajpoot, PhD — Assistant Professor, UIET CSJMU Kanpur',
    description:
      'Research publications, conference presentations, theses, TCS APEX recognition, FDPs, and verified academic credentials of Gayatri Rajpoot at Chhatrapati Shahu Ji Maharaj University, Kanpur.',
    type: 'profile',
    url: 'https://csjmu.ac.in/all-faculty/gayatri-rajpoot/',
    images: [
      {
        url: '/images/gayatri-rajpoot-portrait.jpg',
        width: 800,
        height: 1034,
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
    <html lang="en" className={`scroll-smooth ${fontVariablesClass}`}>
      <body className="bg-bg-primary text-ink-primary font-editorial-sans antialiased selection:bg-accent-primary selection:text-white">
        <SiteShell>{children}</SiteShell>
      </body>
    </html>
  );
}
