import React from 'react';
import { Outlet } from 'react-router-dom';
import { AnnouncementBar } from '../common/AnnouncementBar';
import { DemoDisclaimerBanner } from '../common/DemoDisclaimerBanner';
import { Navbar } from '../common/Navbar';
import { Footer } from '../common/Footer';

export const PublicLayout: React.FC = () => {
  return (
    <div className="min-h-screen flex flex-col bg-cream-50 text-charcoal-900 selection:bg-fresh-200">
      <AnnouncementBar />
      <DemoDisclaimerBanner />
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

