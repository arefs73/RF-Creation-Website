import React from 'react';
import { Metadata } from 'next';
import { OnlineSupportWidget } from '@/components/OnlineSupportWidget';

export const metadata: Metadata = {
  title: 'AI Support | RF Craft',
  description: 'Chat with our AI assistant for instant support and project inquiries.',
  openGraph: {
    title: 'AI Support | RF Craft',
    description: 'Chat with our AI assistant for instant support and project inquiries.',
    url: '/ai-support',
  }
};

export default function AISupportPage() {
  return (
    <div className="py-24 bg-gray-50 dark:bg-gray-900 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-4xl font-bold text-center text-gray-900 dark:text-white mb-12">
          AI Assistant Support
        </h1>
        <div className="max-w-2xl mx-auto bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-100 dark:border-gray-700 overflow-hidden h-[600px] relative">
          <OnlineSupportWidget  />
        </div>
      </div>
    </div>
  );
}
