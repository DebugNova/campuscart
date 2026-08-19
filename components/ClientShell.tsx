'use client';

import React, { useState, Suspense } from 'react';
import Navbar from './Navbar';
import MobileBottomNav from './MobileBottomNav';
import Footer from './Footer';
import CollegeSelectorModal from './CollegeSelectorModal';
import VerificationModal from './VerificationModal';
import TopProgressBar from './TopProgressBar';

export default function ClientShell({ children }: { children: React.ReactNode }) {
  const [isCollegeModalOpen, setIsCollegeModalOpen] = useState(false);
  const [isVerificationModalOpen, setIsVerificationModalOpen] = useState(false);

  return (
    <div className="flex flex-col min-h-screen" suppressHydrationWarning>
      <Suspense fallback={null}>
        <TopProgressBar />
      </Suspense>

      <Navbar 
        onOpenCollegeSelector={() => setIsCollegeModalOpen(true)}
        onOpenVerification={() => setIsVerificationModalOpen(true)}
      />

      <main className="flex-1" suppressHydrationWarning>
        {children}
      </main>

      <Footer />
      <MobileBottomNav />

      {/* Global Modals */}
      <CollegeSelectorModal 
        isOpen={isCollegeModalOpen} 
        onClose={() => setIsCollegeModalOpen(false)} 
      />

      <VerificationModal 
        isOpen={isVerificationModalOpen} 
        onClose={() => setIsVerificationModalOpen(false)} 
      />
    </div>
  );
}
