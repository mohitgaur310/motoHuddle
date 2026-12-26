import React, { useState } from 'react';
import { Camera, CircleCheck, Megaphone, Users } from 'lucide-react';
import { FeedScreen, Phone } from './PhoneScreens';
import { Accent, Section, SectionHeading } from './ui';

const CARDS = [
  {
    icon: Camera,
    label: 'Feed',
    title: 'Ride feed & stories',
    text: 'Photos and stories from the riders you follow and the communities you are in, all in one feed.',
    points: [
      'Share up to five photos in a post, tagged with where you rode',
      'Post a story; the ring turns grey once you have seen it',
      'Like posts, comment and reply in threads',
      'Search for riders and follow the ones you meet on the road',
    ],
  },
  {
    icon: Users,
    label: 'Communities',
    title: 'Find your riding crew',
    text: 'Keep your clubs in one row and discover new ones to join.',
    points: [
      'See the clubs you have joined at a glance',
      'Browse communities and ask to join',
    ],
  },
  {
    icon: Megaphone,
    label: 'Community page',
    title: 'Everything your club needs',
    text: 'Each community has its own page for posts, rides, members and pinned announcements.',
    points: [
      'Pin announcements where members will see them',
      'Find club rides and members in one place',
    ],
  },
];

export const MobileSocial: React.FC = () => {
  const [active, setActive] = useState(0);

  return (
    <Section id="community-feed" className="bg-m-page pb-5">
      <SectionHeading
        pill="Social & community"
        title={<>Feed, Stories &amp; <br /><Accent>Communities.</Accent></>}
        text="Share your rides, follow riders and run your club, the same way it works in the app."
      />
      <div className="mt-5 flex justify-center">
        <Phone width={164} height={345} label="MotoHuddle social feed with stories and a club post">
          <FeedScreen />
        </Phone>
      </div>
      <div className="mt-5 space-y-2">
        {CARDS.map(({ icon: Icon, label, title, text, points }, i) => (
          <button
            key={label}
            type="button"
            onClick={() => setActive(i)}
            aria-expanded={i === active}
            className="flex w-full items-start gap-2.5 rounded-[14px] border border-m-line bg-m-surface p-3 text-left"
          >
            <span className="flex h-[33px] w-[33px] shrink-0 items-center justify-center rounded-[10px] bg-m-tint text-brand-blue-light">
              <Icon className="h-4 w-4" />
            </span>
            <span className="min-w-0">
              <span className="block text-[10px] font-bold uppercase leading-[15px] text-brand-blue-light">{label}</span>
              <span className="mt-[3px] block text-[15px] font-bold leading-[21px] tracking-[-0.01em] text-m-ink">{title}</span>
              <span className="mt-1.5 block text-[13px] leading-[19px] text-m-muted">{text}</span>
              {i === active && (
                <span className="mt-1 block space-y-[5px]">
                  {points.map((p) => (
                    <span key={p} className="flex gap-[7px] text-xs font-medium leading-[17px] text-m-ink">
                      <CircleCheck className="mt-px h-3 w-3 shrink-0 text-[#087B5B] dark:text-[#53E0AE]" />
                      {p}
                    </span>
                  ))}
                </span>
              )}
            </span>
          </button>
        ))}
      </div>
      <p className="mt-5 text-[11px] leading-4 text-m-muted">
        Example screens · communities and riders are illustrative
      </p>
    </Section>
  );
};
