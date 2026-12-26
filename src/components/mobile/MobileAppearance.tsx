import React from 'react';
import { BatteryMedium, Eye, Moon, Shield, Sun } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useTheme } from '../../context/ThemeContext';
import { Accent, Section, SectionHeading } from './ui';

interface ModeCardProps {
  dark?: boolean;
  title: string;
  text: string;
  points: { icon: LucideIcon; text: string }[];
}

/** Always drawn in its own mode, whatever theme the page is using. */
const ModeCard: React.FC<ModeCardProps> = ({ dark = false, title, text, points }) => {
  const Icon = dark ? Moon : Sun;
  const muted = dark ? 'text-[#C1CCDA]' : 'text-[#52637A]';

  return (
    <article
      className={`rounded-[18px] border p-3.5 ${
        dark ? 'border-[#262A34] bg-[#111315] text-white' : 'border-[#E1E6EE] bg-[#F3F4F6] text-[#0F172A]'
      }`}
    >
      <div className="flex items-center gap-2">
        <span
          className={`flex h-[30px] w-[30px] items-center justify-center rounded-[9px] ${
            dark ? 'bg-[#202020]' : 'bg-[#FFDF9A] text-[#6D4004]'
          }`}
        >
          <Icon className="h-3.5 w-3.5" />
        </span>
        <h3 className="text-[17px] font-bold tracking-[-0.02em]">{title}</h3>
      </div>
      <p className={`mt-3 text-[13px] leading-[19px] ${muted}`}>{text}</p>
      <div
        className={`mt-3 rounded-xl border p-2.5 ${
          dark ? 'border-[#353940] bg-[#202020]' : 'border-[#E1E6EE] bg-white'
        }`}
      >
        <div className="flex justify-between text-[9px] font-bold uppercase leading-[14px]">
          <span className={muted}>Nandi Hills Hairpin 9</span>
          <span className={dark ? 'text-[#53E0AE]' : 'text-[#087B5B]'}>Convoy active</span>
        </div>
        <div className="mt-2.5 flex items-center justify-between">
          <span className="text-[27px] font-black leading-6 tracking-[-0.03em]">
            48 <span className={`text-[11px] font-semibold tracking-normal ${muted}`}>KM/H</span>
          </span>
          <span
            className={`flex h-6 items-center rounded-full px-[9px] text-[10px] font-bold ${
              dark ? 'bg-[#382252] text-[#E5CAFA]' : 'bg-[#E7EDFF] text-[#3B82F6]'
            }`}
          >
            Lead Gap: 140m
          </span>
        </div>
        <div className={`mt-2.5 h-[5px] overflow-hidden rounded-full ${dark ? 'bg-[#353940]' : 'bg-[#E7EDFF]'}`}>
          <div className={`h-full w-[78%] rounded-full ${dark ? 'bg-[#676084]' : 'bg-[#3B82F6]'}`} />
        </div>
      </div>
      <div className={`mt-3 grid grid-cols-2 gap-2 text-[11px] leading-4 ${muted}`}>
        {points.map(({ icon: PointIcon, text: label }) => (
          <span key={label} className="flex items-center gap-1.5">
            <PointIcon className={`h-3 w-3 shrink-0 ${dark ? 'text-[#82E7C9]' : 'text-[#3B82F6]'}`} />
            {label}
          </span>
        ))}
      </div>
    </article>
  );
};

export const MobileAppearance: React.FC = () => {
  const { theme, setTheme } = useTheme();

  return (
    <Section id="appearance" className="bg-m-raised pb-5 pt-5">
      <SectionHeading
        pill="Light & dark mode"
        title={<>Made for Midday Sun &amp; <Accent>Night Rides.</Accent></>}
        text="Riders go from bright sun on a handlebar mount to dark highways after sunset. Use light mode, dark mode, or let MotoHuddle follow your phone’s setting."
      />
      <div className="mt-5 grid grid-cols-2 rounded-[14px] border border-m-line bg-m-surface p-1">
        {(['light', 'dark'] as const).map((mode) => {
          const Icon = mode === 'light' ? Sun : Moon;
          const isActive = theme === mode;
          return (
            <button
              key={mode}
              type="button"
              onClick={() => setTheme(mode)}
              aria-pressed={isActive}
              className={`flex h-11 items-center justify-center gap-1.5 rounded-[10px] text-[11px] font-bold uppercase ${
                !isActive
                  ? 'text-m-muted'
                  : mode === 'light'
                    ? 'bg-[#FFDF9A] text-[#643B04]'
                    : 'bg-brand-blue-light text-white'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {mode} mode
            </button>
          );
        })}
      </div>
      <div className="mt-5 space-y-5">
        <ModeCard
          title="Light Mode"
          text="A light background with dark text, so screens stay readable in bright daylight."
          points={[
            { icon: Eye, text: 'High-contrast text' },
            { icon: Shield, text: 'Readable in sunlight' },
          ]}
        />
        <ModeCard
          dark
          title="Dark Mode"
          text="A near-black background that cuts screen glare on dark roads at night."
          points={[
            { icon: BatteryMedium, text: 'Less glare at night' },
            { icon: Eye, text: 'Easier on OLED batteries' },
          ]}
        />
      </div>
    </Section>
  );
};
