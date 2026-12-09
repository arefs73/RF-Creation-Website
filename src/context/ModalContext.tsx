'use client';

import React, { createContext, useContext, useState, ReactNode } from 'react';
import dynamic from 'next/dynamic';

const QuoteModal = dynamic(() => import('@/components/QuoteModal').then(m => m.QuoteModal), { ssr: false });
const OnlineSupportWidget = dynamic(() => import('@/components/OnlineSupportWidget').then(m => m.OnlineSupportWidget), { ssr: false });

interface ModalContextType {
  openQuoteModal: (serviceId?: string, projectTitle?: string) => void;
  openSupportModal: () => void;
}

const ModalContext = createContext<ModalContextType | undefined>(undefined);

export function ModalProvider({ children }: { children: ReactNode }) {
  const [isQuoteModalOpen, setIsQuoteModalOpen] = useState(false);
  const [quoteServiceId, setQuoteServiceId] = useState<string | undefined>(undefined);
  const [quoteProjectTitle, setQuoteProjectTitle] = useState<string | undefined>(undefined);
  
  const [isFloatingSupportOpen, setIsFloatingSupportOpen] = useState(false);

  const openQuoteModal = (serviceId?: string, projectTitle?: string) => {
    // Reset states first to ensure they update when the same modal is opened again
    setQuoteServiceId(undefined);
    setQuoteProjectTitle(undefined);
    
    // Use timeout to ensure state resets before setting new values
    setTimeout(() => {
      setQuoteServiceId(serviceId);
      setQuoteProjectTitle(projectTitle);
      setIsQuoteModalOpen(true);
    }, 0);
  };

  const openSupportModal = () => {
    setIsFloatingSupportOpen(true);
  };

  return (
    <ModalContext.Provider value={{ openQuoteModal, openSupportModal }}>
      {children}
      {isFloatingSupportOpen && (
        <OnlineSupportWidget
          isOpenFloating={true}
          onCloseFloating={() => setIsFloatingSupportOpen(false)}
        />
      )}
      <QuoteModal
        isOpen={isQuoteModalOpen}
        onClose={() => setIsQuoteModalOpen(false)}
        initialServiceId={quoteServiceId}
        initialProjectTitle={quoteProjectTitle}
      />
    </ModalContext.Provider>
  );
}

export function useModals() {
  const context = useContext(ModalContext);
  if (!context) {
    throw new Error('useModals must be used within a ModalProvider');
  }
  return context;
}
