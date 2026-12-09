import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { ServicesSection } from '@/components/ServicesSection';

export const metadata: Metadata = {
  title: 'Services | RF Craft',
  description: 'Explore our comprehensive web and mobile development services.',
  openGraph: {
    title: 'RF Craft',
    description: 'Explore our web and mobile development services.',
    url: '/services',
  }
};

export default function ServicesPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-slate-50 flex items-center justify-center"><div className="w-8 h-8 border-4 border-teal-600 border-t-transparent rounded-full animate-spin"></div></div>}>
      <ServicesSection />
    </Suspense>
  );
}
