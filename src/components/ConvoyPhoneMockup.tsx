import React, { useEffect, useState } from 'react';
import { Wifi, BatteryMedium, Signal, AlertTriangle, Navigation } from 'lucide-react';
import { PhoneScreen } from './AppPhoneScreens';

/**
 * Hero phone: the app's real Live Ride screen (same screens as the group ride
 * section). Visitors can switch between the normal live view and an SOS alert.
 */
export const ConvoyPhoneMockup: React.FC = () => {
  const [view, setView] = useState<'live' | 'sos'>('live');
  const [autoPlay, setAutoPlay] = useState(true);

  // Gently alternate between the two views until the visitor picks one.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setAutoPlay(false);
  }, []);
  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(() => setView(v => (v === 'live' ? 'sos' : 'live')), view === 'live' ? 6000 : 4000);
    return () => clearTimeout(t);
  }, [view, autoPlay]);

  const pick = (v: 'live' | 'sos') => {
    setView(v);
    setAutoPlay(false);
  };

  return (
    <div className="relative mx-auto w-[310px] sm:w-[340px] max-w-full select-none">
      {/* Ambient underglow */}
      <div className="absolute -inset-4 rounded-[48px] filter blur-2xl opacity-40 bg-gradient-to-tr from-brand-purple-glow via-brand-blue to-brand-crimson" />

      {/* Phone frame */}
      <div className="relative rounded-[44px] p-3 shadow-2xl border-4 bg-[#18191B] border-[#2E3138]">
        <div className="absolute -left-1 top-24 w-1 h-8 bg-zinc-600 rounded-l" />
        <div className="absolute -right-1 top-28 w-1 h-12 bg-zinc-600 rounded-r" />

        <div className="relative overflow-hidden rounded-[36px] flex flex-col h-[640px] bg-[#111315] text-white border border-white/10">
          {/* Notch */}
          <div className="absolute top-2.5 left-1/2 -translate-x-1/2 z-40 w-24 h-5 bg-black rounded-full" />

          {/* Status bar */}
          <div className="pt-3 pb-1 px-6 flex items-center justify-between text-[11px] font-semibold text-white/85">
            <span>9:41</span>
            <div className="flex items-center gap-1.5">
              <Signal className="w-3 h-3" />
              <Wifi className="w-3 h-3" />
              <BatteryMedium className="w-3.5 h-3.5" />
            </div>
          </div>

          {/* App screen */}
          <div className="relative flex-1">
            <PhoneScreen step={4} active={view === 'live'} />
            <PhoneScreen step={5} active={view === 'sos'} />
          </div>
        </div>
      </div>

      {/* View switcher */}
      <div className="relative mt-5 flex justify-center">
        <div className="inline-flex p-1 rounded-full bg-light-surface/90 dark:bg-dark-surface/90 border border-light-border dark:border-dark-border shadow-md">
          <button
            onClick={() => pick('live')}
            aria-pressed={view === 'live'}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              view === 'live' ? 'bg-brand-blue text-white' : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white'
            }`}
          >
            <Navigation className="w-3.5 h-3.5" /> Live ride
          </button>
          <button
            onClick={() => pick('sos')}
            aria-pressed={view === 'sos'}
            className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-colors ${
              view === 'sos' ? 'bg-[#EF4444] text-white' : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white'
            }`}
          >
            <AlertTriangle className="w-3.5 h-3.5" /> SOS alert
          </button>
        </div>
      </div>
    </div>
  );
};
