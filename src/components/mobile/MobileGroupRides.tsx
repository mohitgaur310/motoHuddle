import React, { useState } from 'react';
import { InviteScreen, LiveScreen, LobbyScreen, MessagesScreen, Phone, PlanScreen } from './PhoneScreens';
import { Accent, Section, SectionHeading } from './ui';

const STEPS = [
  {
    title: 'Create a group ride',
    text: 'Pick a destination, set the date, time and meeting point, then add your stops along the way.',
    screen: <PlanScreen />,
  },
  {
    title: 'Invite riders',
    text: 'Invite friends from your suggested riders, or search by name or phone. Others can request to join, and you approve them.',
    screen: <InviteScreen />,
  },
  {
    title: 'See who is ready',
    text: 'Riders check in from the lobby before rollout, so you know who is ready and who you are waiting for.',
    screen: <LobbyScreen />,
  },
  {
    title: 'Start the ride and track everyone live',
    text: 'Every rider and the safety vehicle appear on one live map, with the route and stops.',
    screen: <LiveScreen />,
  },
  {
    title: 'Quick messages and SOS',
    text: 'Send a one-tap message like “Puncture!” or “Wait up”, or raise an SOS that the whole convoy sees.',
    screen: <MessagesScreen />,
  },
];

const TABS = [
  { label: 'Plan', steps: [0, 1] },
  { label: 'Lobby', steps: [2] },
  { label: 'Live', steps: [3, 4] },
];

export const MobileGroupRides: React.FC = () => {
  const [active, setActive] = useState(1);

  return (
    <Section id="live-ride" className="bg-m-raised pb-8 pt-5">
      <SectionHeading
        pill="Group rides"
        title={<>From the First Invite to the <Accent>Final Destination.</Accent></>}
        text="Keep your entire riding group connected. Plan the ride, gather your crew in the lobby, then ride together with everyone on one live map."
      />

      <ol className="mt-[14px]">
        {STEPS.map((step, i) => {
          const isActive = i === active;
          return (
            <li key={step.title}>
              <button
                type="button"
                onClick={() => setActive(i)}
                aria-expanded={isActive}
                className={`flex w-full items-start gap-[11px] rounded-xl border px-2.5 text-left ${
                  isActive ? 'border-m-line bg-m-surface py-2.5' : 'min-h-[50px] border-transparent py-2'
                }`}
              >
                <span
                  className={`flex h-6 w-[25px] shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                    isActive ? 'bg-brand-blue-light text-white' : 'bg-m-tint text-brand-blue-light'
                  }`}
                >
                  {i + 1}
                </span>
                <span>
                  <span className="block text-sm font-bold leading-[21px] text-m-ink">{step.title}</span>
                  {isActive && (
                    <span className="mt-1 block text-[13px] leading-[19px] text-m-muted">{step.text}</span>
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ol>

      <div className="mt-1 flex flex-col items-center">
        <div className="flex gap-1.5">
          {TABS.map((tab) => {
            const isActive = tab.steps.includes(active);
            return (
              <button
                key={tab.label}
                type="button"
                onClick={() => setActive(tab.steps[0])}
                aria-pressed={isActive}
                className={`relative h-6 rounded-full px-[9px] text-[10px] font-bold uppercase after:absolute after:-inset-x-[3px] after:-inset-y-2.5 ${
                  isActive ? 'bg-brand-blue-light text-white' : 'bg-m-surface text-m-muted'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
        <div className="mt-3">
          <Phone width={162} height={343} label={`App preview: ${STEPS[active].title}`}>
            {STEPS[active].screen}
          </Phone>
        </div>
        <p className="mt-3 text-[11px] leading-4 text-m-muted" aria-live="polite">
          Step {active + 1} of {STEPS.length} · {STEPS[active].title}
        </p>
      </div>
    </Section>
  );
};
