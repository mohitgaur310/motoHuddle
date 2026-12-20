import React, { useState } from 'react';
import { Camera, Users, Megaphone, CheckCircle } from 'lucide-react';
import { CommunityPhoneScreen } from './CommunityPhoneScreens';
import { SOCIAL_SCREENS } from '../data/communityFeed';
import type { SocialScreenId } from '../data/communityFeed';

const ICONS: Record<SocialScreenId, React.ElementType> = {
  feed: Camera,
  communities: Users,
  community: Megaphone,
};

/**
 * Social & Community: the app's Feed, Communities and Community page in a
 * phone, with a card per screen beside it. Visitors pick the screen; it never
 * changes on its own.
 */
export const CommunityShowcase: React.FC = () => {
  const [active, setActive] = useState<SocialScreenId>('feed');

  return (
    <div className="max-w-6xl mx-auto">
      {/* Phone and cards side by side. On large screens the card column is
          exactly the phone's height (560px screen + frame = 592px), so the two
          start and end together; the open card takes a larger share. */}
      <div className="grid grid-cols-1 lg:grid-cols-[auto_minmax(0,1fr)] gap-10 lg:gap-16 items-center">

        {/* Phone */}
        <div className="flex justify-center">
          <div className="relative w-[280px] rounded-[44px] p-3 bg-zinc-900 border-4 border-zinc-800 shadow-2xl">
            <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 w-24 h-5 bg-black rounded-full" />
            <div className="relative h-[560px] rounded-[34px] overflow-hidden bg-[#111315] pt-9">
              <div className="relative h-full">
                {SOCIAL_SCREENS.map(s => (
                  <CommunityPhoneScreen key={s.id} screen={s.id} active={s.id === active} />
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Screen picker */}
        <div className="flex flex-col gap-4 lg:h-[592px]" role="tablist" aria-label="App screens">
          {SOCIAL_SCREENS.map(screen => {
            const isActive = screen.id === active;
            const Icon = ICONS[screen.id];
            return (
              <button
                key={screen.id}
                role="tab"
                aria-selected={isActive}
                onClick={() => setActive(screen.id)}
                className={`w-full flex flex-col justify-center px-6 py-5 rounded-3xl text-left transition-all duration-300 border ${
                  isActive
                    ? 'lg:flex-[1.8] glass-card border-brand-blue/50 shadow-xl'
                    : 'lg:flex-1 border-light-border dark:border-dark-border bg-light-surface/60 dark:bg-dark-surface/40 hover:border-brand-blue/40'
                }`}
              >
                <div className="flex items-start gap-5">
                  <span
                    className={`w-11 h-11 shrink-0 rounded-2xl flex items-center justify-center transition-colors ${
                      isActive ? 'bg-brand-blue text-white' : 'bg-brand-blue/15 text-brand-blue'
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div className="flex-1 min-w-0">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">{screen.label}</span>
                    <h3 className="font-montserrat font-bold text-base sm:text-lg text-light-text dark:text-dark-text mt-0.5">
                      {screen.title}
                    </h3>
                    <p className="text-sm text-light-muted dark:text-dark-muted leading-relaxed mt-1">{screen.description}</p>
                    <ul
                      className={`grid gap-2 overflow-hidden transition-all duration-300 ${
                        isActive ? 'max-h-64 mt-3 opacity-100' : 'max-h-0 opacity-0'
                      }`}
                    >
                      {screen.points.map(point => (
                        <li key={point} className="flex items-start gap-2 text-xs sm:text-sm text-light-text dark:text-dark-text">
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <span>{point}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      <p className="mt-6 text-center text-xs text-light-muted dark:text-dark-muted">
        Example screens · communities and riders are illustrative
      </p>
    </div>
  );
};
