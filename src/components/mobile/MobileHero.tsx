import React from 'react';
import { MapPin, MessageSquareText, ShieldAlert, TriangleAlert, Users } from 'lucide-react';
import { LiveScreen, Phone } from './PhoneScreens';
import { Accent, Pill, Section, StoreButtons } from './ui';

const FEATURES = [
  { icon: Users, title: 'Lobby → Live', text: 'Convoy Ride Flow', tone: 'bg-m-tint text-brand-blue-light' },
  { icon: ShieldAlert, title: '1-Tap SOS', text: 'Seen by Your Convoy', tone: 'bg-m-tint text-brand-blue-light' },
  { icon: MapPin, title: 'Live Map', text: 'Every Rider’s Pin', tone: 'bg-[#DCF6ED] text-[#30C04F] dark:bg-[#12362B]' },
  { icon: MessageSquareText, title: 'Ride Chat', text: 'Group Chat per Trip', tone: 'bg-[#FFF3CD] text-[#E0A800] dark:bg-[#3A2F10] dark:text-[#FFCC00]' },
];

export const MobileHero: React.FC<{ onOpenDownload: () => void }> = ({ onOpenDownload }) => (
  <Section className="bg-m-page pb-8 pt-5">
    <Pill>MOTORCYCLE GROUP RIDES&nbsp; •&nbsp; iOS &amp; Android</Pill>
    <h1 className="mt-3 text-[clamp(31px,9.75vw,38px)] font-black leading-[1.053] tracking-[-0.05em] text-m-ink">
      The Ultimate
      <br />
      Co-Pilot for Every
      <br />
      <Accent>Group Ride</Accent> &amp;
      <br />
      Weekend Escape.
    </h1>
    <p className="mb-5 mt-3 text-[15px] leading-[23px] text-m-muted">
      Find your next ride, plan it with your crew, ride together on a live convoy map with safety vehicle support, and
      stay connected with riding communities across India.
    </p>
    <StoreButtons onOpenDownload={onOpenDownload} />

    <div className="mt-6 flex flex-col items-center">
      <Phone width={186} height={369} label="MotoHuddle live ride map showing the convoy route and an active SOS alert">
        <LiveScreen sos />
      </Phone>
      <div className="mt-3 flex gap-1.5">
        <span className="flex h-6 items-center rounded-full bg-m-surface px-[9px] text-[10px] font-semibold text-m-muted">
          Live ride
        </span>
        <span className="flex h-6 items-center gap-1.5 rounded-full bg-[#FEE2E2] px-[9px] text-[10px] font-bold text-[#B91C1C] dark:bg-[#431A1D] dark:text-[#FF9C9C]">
          <TriangleAlert className="h-2.5 w-2.5" />
          SOS alert
        </span>
      </div>
    </div>

    <div className="mt-8 grid grid-cols-2 gap-y-[22px]">
      {FEATURES.map(({ icon: Icon, title, text, tone }) => (
        <div key={title} className="flex items-center gap-[7px] pl-[9px]">
          <span className={`flex h-[25px] w-[25px] shrink-0 items-center justify-center rounded-lg ${tone}`}>
            <Icon className="h-[15px] w-[15px]" />
          </span>
          <span>
            <span className="block text-xs font-bold leading-[18px] text-m-ink">{title}</span>
            <span className="block text-[10px] leading-[18px] text-m-muted">{text}</span>
          </span>
        </div>
      ))}
    </div>
  </Section>
);
