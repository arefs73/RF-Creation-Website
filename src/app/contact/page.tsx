import React from 'react';
import { Metadata } from 'next';
import { ContactSection } from '@/components/ContactSection';
import { MapWrapper } from '@/components/MapWrapper';

export const metadata: Metadata = {
  title: 'Contact Us | RF Craft',
  description: 'Get in touch with us to start your next project.',
  openGraph: {
    title: 'Contact | RF Craft',
    description: 'Get in touch with us to start your next project.',
    url: '/contact',
  }
};

export default function ContactPage() {
  return (
    <>
      <ContactSection />
      <MapWrapper />
    </>
  );
}
