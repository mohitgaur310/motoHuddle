import React, { useState } from 'react';
import { ThemeProvider } from './context/ThemeContext';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { LiveRideSpotlight } from './components/LiveRideSpotlight';
import { CuratedDestinations } from './components/CuratedDestinations';
import { GarageAndCommunity } from './components/GarageAndCommunity';
import { ThemeComparison } from './components/ThemeComparison';
import { DownloadModal } from './components/DownloadModal';
import { Footer } from './components/Footer';
import { MobileSite } from './components/mobile/MobileSite';
import { useIsMobile } from './hooks/useIsMobile';

export const AppContent: React.FC = () => {
  const [downloadModalOpen, setDownloadModalOpen] = useState(false);
  const isMobile = useIsMobile();
  const scrollToFeatures = () => {
    document.getElementById('live-ride')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen flex flex-col transition-colors duration-300">
      {isMobile ? (
        <MobileSite onOpenDownload={() => setDownloadModalOpen(true)} />
      ) : (
        <>
          {/* Sticky Blurred Glass Navigation */}
          <Navbar 
            onOpenDownload={() => setDownloadModalOpen(true)}
            onSeeFeatures={scrollToFeatures}
          />

          {/* Main Marketing Content Flow */}
          <main className="flex-1">
            {/* 1. Hero Section with Interactive Phone Mockup */}
            <Hero 
              onOpenDownload={() => setDownloadModalOpen(true)}
              onSeeFeatures={scrollToFeatures}
            />

            {/* 2. Live Ride & Safety Escort Spotlight (HostRideLobby & RideLive) */}
            <LiveRideSpotlight />

            {/* 3. Curated Categories & Popular Scenic Destinations */}
            <CuratedDestinations />

            {/* 4. Digital Garage, Metric Counters & Rider Community Feed */}
            <GarageAndCommunity />

            {/* 5. Dedicated Dual Ergonomic Theme Switcher Showcase Card */}
            <ThemeComparison />
          </main>

          {/* Comprehensive Footer */}
          <Footer 
            onOpenDownload={() => setDownloadModalOpen(true)}
          />
        </>
      )}

      {/* Interactive Modals */}
      <DownloadModal 
        isOpen={downloadModalOpen}
        onClose={() => setDownloadModalOpen(false)}
      />

    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
