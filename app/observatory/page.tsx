import React from 'react';
import type { Metadata } from 'next';
import { Observatory } from '@/components/observatory/Observatory';

export const metadata: Metadata = {
  title: 'Research Observatory — Gayatri Rajpoot',
  description:
    'Full-screen interactive 3D research environment and spatial index of research domains in Deep Learning, Machine Learning, Artificial Intelligence, and Computer Vision at CSJM University, Kanpur.',
  keywords: [
    'Research Observatory',
    'Gayatri Rajpoot',
    'Spatial Information System',
    'Deep Learning',
    'Machine Learning',
    'Artificial Intelligence',
    'Computer Vision',
    '3D Scientific Visualization',
    'CSJMU Kanpur',
  ],
  openGraph: {
    title: 'Research Observatory — Gayatri Rajpoot, PhD',
    description:
      'Explore academic research domains through an interactive 3D spatial exhibition.',
    type: 'website',
  },
};

export default function ObservatoryPage() {
  return <Observatory />;
}
