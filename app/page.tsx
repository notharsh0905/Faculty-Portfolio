import React from 'react';
import fs from 'node:fs';
import path from 'node:path';
import { Hero } from '@/components/hero/Hero';
import { IntelligenceSculpture } from '@/components/three/IntelligenceSculpture';
import { CompactProfile } from '@/components/academic/CompactProfile';
import { ResearchGallery } from '@/components/research/ResearchGallery';
import { PLATE_ASSET_PATHS } from '@/components/research/ExplorationPlate';
import { Publications } from '@/components/academic/Publications';
import { Credentials } from '@/components/academic/Credentials';
import { ObservatoryInvitation } from '@/components/research/ObservatoryInvitation';
import { Contact } from '@/components/academic/Contact';

function getAvailablePlates(): Record<string, boolean> {
  const result: Record<string, boolean> = {};
  for (const [id, relPath] of Object.entries(PLATE_ASSET_PATHS)) {
    const absPath = path.join(process.cwd(), 'public', relPath.replace(/^\//, ''));
    result[id] = fs.existsSync(absPath);
  }
  return result;
}

export default function HomePage() {
  const availablePlates = getAvailablePlates();

  return (
    <>
      {/* 01. Opening Editorial Spread */}
      <Hero />

      {/* 02. Signature Interactive Mathematical Sculpture */}
      <IntelligenceSculpture />

      {/* 03. Compact Academic Profile & Institutional Record */}
      <CompactProfile />

      {/* 04. Curated Asymmetric Research Gallery */}
      <ResearchGallery availablePlates={availablePlates} />

      {/* 05. Selected Scholarly Record (Pass 2C redesign scope) */}
      <div className="bg-bg-primary text-ink-primary">
        <Publications />
        <Credentials />
      </div>

      {/* 06. Interactive Research Observatory Threshold */}
      <ObservatoryInvitation />

      {/* 07. Academic Correspondence & Closing Colophon */}
      <Contact />
    </>
  );
}
