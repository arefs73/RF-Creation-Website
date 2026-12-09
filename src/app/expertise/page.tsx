import React from 'react';
import { Metadata } from 'next';
import { SkillsSection } from '@/components/SkillsSection';

export const metadata: Metadata = {
  title: 'Expertise | RF Craft',
  description: 'Our technical expertise and core competencies across web, mobile, and AI.',
  openGraph: {
    title: 'Expertise | RF Craft',
    description: 'Discover our technical expertise and capabilities.',
    url: '/expertise',
  }
};

export default function ExpertisePage() {
  return <SkillsSection />;
}
