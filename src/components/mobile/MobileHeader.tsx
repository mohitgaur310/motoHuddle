import React, { useEffect, useState } from 'react';
import { ChevronRight, Menu, Moon, Sun, X } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Logo } from './ui';

interface MobileHeaderProps {
  onOpenDownload: () => void;
  onOpenPublicRides: () => void;
}

const LINKS = [
  { label: 'Group Rides', href: '#live-ride' },
  { label: 'Popular Places', href: '#scenic-routes' },
  { label: 'Digital Garage', href: '#digital-garage' },
  { label: 'Social & Community', href: '#community-feed' },
  { label: 'Light & Dark Mode', href: '#appearance' },
];

const rowClass =
  'flex min-h-[44px] w-full items-center justify-between rounded-xl px-3 text-left text-sm font-semibold text-m-ink active:bg-m-tint';

export const MobileHeader: React.FC<MobileHeaderProps> = ({ onOpenDownload, onOpenPublicRides }) => {
  const { isDark, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 bg-m-surface">
      <div className="mx-auto flex h-16 max-w-[552px] items-center justify-between px-5">
        <a href="#" aria-label="MotoHuddle home">
          <Logo />
        </a>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenDownload}
            className="h-11 rounded-xl bg-brand-blue-light px-[13px] text-xs font-bold uppercase text-white"
          >
            Get App
          </button>
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="flex h-11 w-11 items-center justify-center rounded-xl border border-m-line text-m-ink"
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-[19px] w-[19px]" />}
          </button>
        </div>
      </div>

      {open && (
        <>
          <div className="fixed inset-x-0 bottom-0 top-16 bg-black/40" onClick={() => setOpen(false)} />
          <nav
            id="mobile-menu"
            className="absolute inset-x-0 top-16 max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-m-line bg-m-surface px-2 py-2 shadow-xl"
          >
            {LINKS.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setOpen(false)} className={rowClass}>
                {link.label}
                <ChevronRight className="h-4 w-4 text-m-muted" />
              </a>
            ))}
            <button
              type="button"
              onClick={() => {
                setOpen(false);
                onOpenPublicRides();
              }}
              className={rowClass}
            >
              Explore Public Rides
              <ChevronRight className="h-4 w-4 text-m-muted" />
            </button>
            <button type="button" onClick={toggleTheme} className={rowClass}>
              Switch to {isDark ? 'light' : 'dark'} mode
              {isDark ? <Sun className="h-4 w-4 text-m-muted" /> : <Moon className="h-4 w-4 text-m-muted" />}
            </button>
          </nav>
        </>
      )}
    </header>
  );
};
