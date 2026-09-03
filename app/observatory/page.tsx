import React from 'react';
import type { Metadata } from 'next';
import { Observatory } from '@/components/observatory/Observatory';

export const metadata: Metadata = {
  title: 'Research Observatory — Gayatri Rajpoot',
  description:
    'Full-screen interactive 3D research environment and spatial index of university-documented research interests in Deep Learning, Machine Learning, Artificial Intelligence, and Data Structures & Algorithms at CSJM University, Kanpur.',
  keywords: [
    'Research Observatory',
    'Gayatri Rajpoot',
    'Spatial Information System',
    'Deep Learning',
    'Machine Learning',
    'Artificial Intelligence',
    'Algorithms',
    '3D Scientific Visualization',
    'CSJMU Kanpur',
  ],
  openGraph: {
    title: 'Research Observatory — Gayatri Rajpoot, M.Tech',
    description:
      'Explore university-documented academic research interests through an interactive 3D spatial field.',
    type: 'website',
  },
};

export default function ObservatoryPage() {
  return <Observatory />;
}
