import React, { useEffect, useState } from 'react';
import { PhoneScreen } from './AppPhoneScreens';
import type { StepId } from './AppPhoneScreens';
import {
  Plus,
  Navigation,
  AlertTriangle,
  UserPlus,
  Users,
  CheckCircle,
  Radio,
} from 'lucide-react';

/*
 * Rider journey: create → invite → lobby → live → communicate / SOS.
 * The phone mockup changes with each step, moving from the ride lobby to live tracking.
 * Demo riders are numbered only; no names or personal details.
 */


const STEPS: { id: StepId; title: string; text: string; icon: React.ElementType }[] = [
  {
    id: 1,
    title: 'Create a group ride',
    text: 'Plan the ride with a trip name, meetup point, destination, dates and time. Mark food, stay or a safety vehicle if the ride needs one.',
    icon: Plus,
  },
  {
    id: 2,
    title: 'Invite riders',
    text: 'Invite friends from your suggested riders, or search by name or phone. Others can request to join, and you approve them.',
    icon: UserPlus,
  },
  {
    id: 3,
    title: 'See who is ready',
    text: 'The ride lobby counts down to rollout. See who has checked in and who is still on the way, extend the time if needed, then begin the ride.',
    icon: Users,
  },
  {
    id: 4,
    title: 'Start the ride and track everyone live',
    text: 'Every rider, and the safety car, shows up on one live map, with route progress, distance left and ETA until you reach the destination.',
    icon: Navigation,
  },
  {
    id: 5,
    title: 'Quick messages and SOS',
    text: 'Tap Puncture!, Taking a break or Wait up to alert the whole group, and hold the SOS button to raise an alert everyone sees on the map.',
    icon: AlertTriangle,
  },
];

const PHASES = [
  { label: 'Plan', steps: [1, 2] },
  { label: 'Lobby', steps: [3] },
  { label: 'Live', steps: [4, 5] },
];

const STEP_MS = 5000;

export const LiveRideSpotlight: React.FC = () => {
  const [activeStep, setActiveStep] = useState<StepId>(1);
  const [autoPlay, setAutoPlay] = useState(true);

  // Respect reduced-motion: no auto-advance.
  useEffect(() => {
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) setAutoPlay(false);
  }, []);

  useEffect(() => {
    if (!autoPlay) return;
    const t = setTimeout(() => setActiveStep(s => ((s % 5) + 1) as StepId), STEP_MS);
    return () => clearTimeout(t);
  }, [activeStep, autoPlay]);

  const selectStep = (id: StepId) => {
    setActiveStep(id);
    setAutoPlay(false);
  };

  const activePhase = PHASES.findIndex(p => p.steps.includes(activeStep));

  return (
    <section id="live-ride" className="py-24 relative bg-light-surface/50 dark:bg-dark-bg/60 border-t border-b border-light-border dark:border-dark-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-crimson/10 text-brand-crimson text-xs font-bold uppercase tracking-wider mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Group Rides</span>
          </div>
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-light-text dark:text-dark-text mb-4">
            From the First Invite to the{' '}
            <span className="text-brand-blue">
              Final Destination.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
            Keep your entire riding group connected. Plan the ride, gather your crew in the lobby, then ride together with everyone on one live map.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">

          {/* Journey Steps */}
          <ol className="lg:col-span-7 relative space-y-3">
            {/* Timeline line */}
            <span className="absolute left-[27px] top-6 bottom-6 w-px bg-light-border dark:bg-dark-border" aria-hidden="true" />
            {STEPS.map(step => {
              const isActive = step.id === activeStep;
              const isDone = step.id < activeStep;
              const Icon = step.icon;
              return (
                <li key={step.id} id={step.id === 4 ? 'safety-escort' : undefined}>
                  <button
                    onClick={() => selectStep(step.id)}
                    aria-current={isActive ? 'step' : undefined}
                    className={`relative w-full flex items-start gap-4 p-4 rounded-2xl text-left transition-all border ${
                      isActive
                        ? 'glass-card border-brand-blue/50 shadow-xl'
                        : 'border-transparent hover:bg-light-surface/70 dark:hover:bg-dark-surface/60'
                    }`}
                  >
                    <span
                      className={`relative z-10 w-6 h-6 mt-0.5 shrink-0 rounded-full flex items-center justify-center text-[11px] font-black ${
                        isActive
                          ? 'bg-brand-blue text-white shadow-glow-blue'
                          : isDone
                          ? 'bg-brand-blue/20 text-brand-blue'
                          : 'bg-light-surface dark:bg-dark-surfaceAlt text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border'
                      }`}
                    >
                      {isDone ? <CheckCircle className="w-3.5 h-3.5" /> : step.id}
                    </span>
                    <div className="flex-1">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${isActive ? 'text-brand-blue' : 'text-light-muted dark:text-dark-muted'}`} />
                        <h3 className={`font-montserrat font-bold text-base ${isActive ? 'text-light-text dark:text-dark-text' : 'text-light-muted dark:text-dark-muted'}`}>
                          {step.title}
                        </h3>
                      </div>
                      <p
                        className={`text-sm text-light-muted dark:text-dark-muted leading-relaxed overflow-hidden transition-all duration-300 ${
                          isActive ? 'max-h-24 mt-1.5 opacity-100' : 'max-h-0 opacity-0'
                        }`}
                      >
                        {step.text}
                      </p>
                      {isActive && autoPlay && (
                        <div className="mt-3 h-0.5 rounded bg-light-border dark:bg-dark-border overflow-hidden">
                          <div
                            key={activeStep}
                            className="h-full bg-brand-blue"
                            style={{ animation: `journey-progress ${STEP_MS}ms linear forwards` }}
                          />
                        </div>
                      )}
                    </div>
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Phone Mockup: Plan → Lobby → Live */}
          <div className="lg:col-span-5 order-first lg:order-none flex flex-col items-center">
            {/* Phase track */}
            <div className="flex items-center gap-2 mb-4" aria-hidden="true">
              {PHASES.map((phase, i) => (
                <React.Fragment key={phase.label}>
                  {i > 0 && (
                    <span className={`w-8 h-0.5 rounded transition-colors duration-500 ${i <= activePhase ? 'bg-brand-blue' : 'bg-light-border dark:bg-dark-border'}`} />
                  )}
                  <span
                    className={`px-3 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider transition-all duration-500 ${
                      i === activePhase
                        ? phase.label === 'Live'
                          ? 'bg-brand-crimson text-white shadow-glow-crimson'
                          : 'bg-brand-blue text-white shadow-glow-blue'
                        : i < activePhase
                        ? 'bg-brand-blue/15 text-brand-blue'
                        : 'bg-light-surface dark:bg-dark-surface text-light-muted dark:text-dark-muted border border-light-border dark:border-dark-border'
                    }`}
                  >
                    {phase.label}
                  </span>
                </React.Fragment>
              ))}
            </div>

            <div className="relative w-[300px] sm:w-[320px] rounded-[44px] p-3 bg-zinc-900 border-4 border-zinc-800 shadow-2xl">
              <div className="absolute top-5 left-1/2 -translate-x-1/2 z-20 w-24 h-5 bg-black rounded-full" />
              <div className="relative h-[600px] rounded-[34px] overflow-hidden bg-[#111315] pt-9">
                <div className="relative h-full">
                  {([1, 2, 3, 4, 5] as StepId[]).map(id => (
                    <PhoneScreen key={id} step={id} active={id === activeStep} />
                  ))}
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs text-light-muted dark:text-dark-muted">
              Step {activeStep} of 5 · {STEPS[activeStep - 1].title}
            </p>
          </div>
        </div>

      </div>
    </section>
  );
};
