import React from 'react';
import { Metadata } from 'next';
import { GallerySection } from '@/components/GallerySection';

export const metadata: Metadata = {
  title: 'Projects | RF Craft',
  description: 'Browse our portfolio of successful web and mobile applications.',
  openGraph: {
    title: 'Projects | RF Craft',
    description: 'View our successful client projects and case studies.',
    url: '/projects',
  }
};

export default function ProjectsPage() {
  return <GallerySection />;
}
