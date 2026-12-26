import React, { useState } from 'react';
import { Check, Heart, Send } from 'lucide-react';
import { BRAND, Logo, StoreButtons } from './ui';

const COLUMNS = [
  {
    title: 'Platform Features',
    links: [
      ['RideLive Convoy Radar', '#live-ride'],
      ['HostRideLobby Muster', '#live-ride'],
      ['Safety Vehicles', '#digital-garage'],
      ['Digital Garage', '#digital-garage'],
      ['Popular Routes', '#scenic-routes'],
    ],
  },
  {
    title: 'Safety & Governance',
    links: [
      ['SOS Alerts', '#safety'],
      ['Convoy Riding Code', '#guidelines'],
      ['Rider Privacy Policy', '#privacy'],
      ['Terms of Service', '#terms'],
      ['Safety Vehicle Guidelines', '#escort'],
    ],
  },
];

export const MobileFooter: React.FC<{ onOpenDownload: () => void }> = ({ onOpenDownload }) => {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-m-surface px-5 pb-[max(2.5rem,env(safe-area-inset-bottom))] pt-9">
      <div className="mx-auto max-w-lg">
        <Logo />
        <p className="mb-3 mt-3 text-sm leading-[21px] text-m-muted">
          The social app for motorcycle group rides. Find your next ride, plan it with your crew, ride it live together,
          and stay connected after.
        </p>
        <StoreButtons onOpenDownload={onOpenDownload} />

        <div className="mt-5 grid grid-cols-2 gap-3">
          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title}>
              <h4 className="text-[10px] font-bold uppercase leading-[15px] text-m-ink">{col.title}</h4>
              <ul className="mt-1">
                {col.links.map(([label, href]) => (
                  <li key={label}>
                    <a href={href} className="block py-1 text-xs leading-[17px] text-m-muted">{label}</a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-4 rounded-[18px] border border-m-line bg-m-selected p-3.5">
          <h4 className="text-xs font-bold uppercase leading-[18px] text-m-ink">The Weekend Huddle</h4>
          <p className="mt-1.5 text-[13px] leading-[19px] text-m-muted">
            New routes, ride ideas and community ride invites in your inbox.
          </p>
          <form
            onSubmit={handleSubscribe}
            className="mt-2 flex items-center rounded-xl border border-m-line bg-m-surface p-1 focus-within:border-brand-blue-light"
          >
            {/* 16px text stops iOS Safari zooming the page on focus */}
            <input
              type="email"
              required
              aria-label="Email address"
              autoComplete="email"
              placeholder="rider@throttle.com"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                setSubscribed(false);
              }}
              className="h-11 min-w-0 flex-1 bg-transparent px-1.5 text-base text-m-ink outline-none placeholder:text-[13px] placeholder:text-m-muted"
            />
            <button
              type="submit"
              aria-label="Subscribe"
              className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[9px] bg-brand-blue-light text-white"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
          {subscribed && (
            <p role="status" className="mt-2 flex items-center gap-1 text-[11px] font-bold text-[#087B5B] dark:text-[#53E0AE]">
              <Check className="h-3.5 w-3.5" />
              Welcome to the pack! Check your inbox.
            </p>
          )}
        </div>

        <div className="mt-5 text-[11px] leading-[22px] text-m-muted">
          <p>© {new Date().getFullYear()} {BRAND}. All rights reserved.</p>
          <p>
            Engineered with <Heart className="inline h-2.5 w-2.5 fill-current" aria-label="love" /> for riders everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
};
