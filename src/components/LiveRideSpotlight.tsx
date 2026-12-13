import React, { useEffect, useState } from 'react';
import {
  Plus,
  UserPlus,
  Users,
  Navigation,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  CheckCircle,
  Truck,
  Radio,
  Send,
  Fuel,
  Coffee,
  Hand,
} from 'lucide-react';

/*
 * Rider journey: create → invite → lobby → live → communicate / SOS.
 * The phone mockup changes with each step, moving from the ride lobby to live tracking.
 * Demo riders are numbered only; no names or personal details.
 */

type StepId = 1 | 2 | 3 | 4 | 5;

const STEPS: { id: StepId; title: string; text: string; icon: React.ElementType }[] = [
  {
    id: 1,
    title: 'Create a group ride',
    text: 'Set the meetup point, destination, date and time. Add a cover photo and make it public or private.',
    icon: Plus,
  },
  {
    id: 2,
    title: 'Invite riders',
    text: 'Invite the riders you follow or your club. Others can request to join, and you approve them.',
    icon: UserPlus,
  },
  {
    id: 3,
    title: 'See who is ready',
    text: 'In the ride lobby, see who has checked in, who is on the way and who is not responding, before you roll out.',
    icon: Users,
  },
  {
    id: 4,
    title: 'Start the ride and track everyone live',
    text: 'Start when the group is ready. Every rider, and the safety car, shows up on one live map until you reach the destination.',
    icon: Navigation,
  },
  {
    id: 5,
    title: 'Quick messages and SOS',
    text: 'Send a quick update to the whole group in one tap, chat in the ride group, and raise an SOS that everyone sees instantly.',
    icon: AlertTriangle,
  },
];

const PHASES = [
  { label: 'Plan', steps: [1, 2] },
  { label: 'Lobby', steps: [3] },
  { label: 'Live', steps: [4, 5] },
];

const STEP_MS = 5000;

type RiderStatus = 'ready' | 'onTheWay' | 'noResponse';

const LOBBY_RIDERS: { label: string; color: string; status: RiderStatus; detail: string }[] = [
  { label: 'You (Host)', color: '#F0535C', status: 'ready', detail: 'At meetup point' },
  { label: 'Rider 2', color: '#4B70F5', status: 'ready', detail: 'At meetup point' },
  { label: 'Rider 3', color: '#EBC307', status: 'ready', detail: 'At meetup point' },
  { label: 'Rider 4', color: '#DB1FFF', status: 'onTheWay', detail: '1.2 km away' },
  { label: 'Rider 5', color: '#64748B', status: 'noResponse', detail: 'Invited 2 days ago' },
];

const STATUS_STYLE: Record<RiderStatus, { text: string; className: string }> = {
  ready: { text: 'Ready', className: 'bg-brand-blue/20 text-brand-blue' },
  onTheWay: { text: 'On the way', className: 'bg-brand-amber/15 text-brand-amber' },
  noResponse: { text: 'Not responding', className: 'bg-white/10 text-zinc-400' },
};

// Positions along the road in the live map (percent of the map area).
const LIVE_PINS = [
  { id: 'r3', label: '3', color: '#EBC307', x: 74, y: 22 },
  { id: 'r2', label: '2', color: '#4B70F5', x: 61, y: 38 },
  { id: 'you', label: 'You', color: '#F0535C', x: 47, y: 53 },
  { id: 'r4', label: '4', color: '#DB1FFF', x: 35, y: 67 },
  { id: 'car', label: 'car', color: '#2563EB', x: 22, y: 82 },
];

const RoadMap: React.FC<{ dim?: boolean }> = ({ dim }) => (
  <div className={`absolute inset-0 bg-[#15171B] transition-opacity duration-500 ${dim ? 'opacity-60' : 'opacity-100'}`}>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      <path d="M 15 92 C 28 80, 30 70, 42 58 C 56 44, 55 36, 80 12" fill="none" stroke="#2E323A" strokeWidth="9" strokeLinecap="round" />
      <path d="M 15 92 C 28 80, 30 70, 42 58 C 56 44, 55 36, 80 12" fill="none" stroke="#EBC307" strokeWidth="0.8" strokeDasharray="3 3" />
    </svg>
    {/* Destination flag */}
    <div className="absolute" style={{ left: '82%', top: '8%' }}>
      <MapPin className="w-5 h-5 text-brand-crimson -translate-x-1/2 -translate-y-full" fill="currentColor" />
    </div>
    {LIVE_PINS.map(p => (
      <div
        key={p.id}
        className="absolute -translate-x-1/2 -translate-y-1/2"
        style={{ left: `${p.x}%`, top: `${p.y}%` }}
      >
        {p.id === 'you' && <span className="absolute inset-0 rounded-full bg-brand-crimson/40 animate-ping" />}
        <div
          className="relative w-6 h-6 rounded-full border-2 border-white shadow-lg flex items-center justify-center text-[8px] font-black text-white"
          style={{ backgroundColor: p.color }}
        >
          {p.id === 'car' ? <Truck className="w-3 h-3" /> : p.id === 'you' ? '' : p.label}
        </div>
      </div>
    ))}
  </div>
);

/** One screen of the phone mockup per step. All are stacked and cross-fade. */
const PhoneScreen: React.FC<{ step: StepId; active: boolean }> = ({ step, active }) => {
  const base = `absolute inset-0 flex flex-col transition-all duration-500 ${
    active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
  }`;

  if (step === 1) {
    return (
      <div className={base} aria-hidden={!active}>
        <div className="px-4 pt-3 pb-2 text-white">
          <div className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">New ride</div>
          <div className="font-montserrat font-bold text-sm">Create Ride</div>
        </div>
        <div className="mx-4 h-24 rounded-xl bg-gradient-to-br from-brand-blue/40 to-brand-crimson/30 flex items-end p-2">
          <span className="text-[10px] font-bold text-white/90">Cover photo</span>
        </div>
        <div className="px-4 py-3 space-y-2">
          {[
            { icon: MapPin, label: 'Meetup point', value: 'Hebbal Flyover, Bengaluru' },
            { icon: Navigation, label: 'Destination', value: 'Nandi Hills' },
            { icon: Calendar, label: 'Date', value: 'Sun, 17 Jan' },
            { icon: Clock, label: 'Rollout', value: '5:00 AM' },
          ].map(f => (
            <div key={f.label} className="flex items-center gap-2 p-2 rounded-lg bg-white/5 border border-white/10">
              <f.icon className="w-3.5 h-3.5 text-brand-blue shrink-0" />
              <div className="min-w-0">
                <div className="text-[9px] text-zinc-400">{f.label}</div>
                <div className="text-[11px] font-semibold text-white truncate">{f.value}</div>
              </div>
            </div>
          ))}
          <div className="flex gap-2 pt-1">
            <span className="flex-1 text-center py-1.5 rounded-lg bg-brand-blue text-white text-[10px] font-bold">Public</span>
            <span className="flex-1 text-center py-1.5 rounded-lg bg-white/5 text-zinc-400 text-[10px] font-bold">Private</span>
          </div>
        </div>
        <div className="mt-auto p-3">
          <div className="py-2.5 rounded-xl bg-brand-blue text-white text-center text-xs font-bold">Create Ride</div>
        </div>
      </div>
    );
  }

  if (step === 2) {
    return (
      <div className={base} aria-hidden={!active}>
        <div className="px-4 pt-3 pb-2 text-white">
          <div className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Nandi Hills Sunrise Ride</div>
          <div className="font-montserrat font-bold text-sm">Invite Riders</div>
        </div>
        <div className="mx-4 mb-2 px-3 py-2 rounded-lg bg-white/5 border border-white/10 text-[11px] text-zinc-500">Search riders…</div>
        <div className="px-4 space-y-1.5">
          {LOBBY_RIDERS.slice(1).map((r, i) => (
            <div key={r.label} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
              <div className="flex items-center gap-2">
                <span className="w-6 h-6 rounded-full flex items-center justify-center text-[9px] font-black text-white" style={{ backgroundColor: r.color }}>
                  {i + 2}
                </span>
                <span className="text-[11px] font-semibold text-white">{r.label}</span>
              </div>
              <span className="text-[9px] font-bold px-2 py-0.5 rounded-full bg-brand-blue/20 text-brand-blue flex items-center gap-1">
                <CheckCircle className="w-2.5 h-2.5" /> Invited
              </span>
            </div>
          ))}
        </div>
        <div className="mx-4 mt-3 p-2.5 rounded-lg bg-brand-blue/15 border border-brand-blue/30 flex items-center justify-between">
          <span className="text-[11px] font-semibold text-white">Requests to join</span>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-brand-blue text-white">2 new</span>
        </div>
        <div className="mt-auto p-3">
          <div className="py-2.5 rounded-xl bg-brand-blue text-white text-center text-xs font-bold">Send Invites</div>
        </div>
      </div>
    );
  }

  if (step === 3) {
    return (
      <div className={base} aria-hidden={!active}>
        <div className="px-4 pt-3 pb-2 flex items-center justify-between text-white">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-brand-blue">Lobby open</div>
            <div className="font-montserrat font-bold text-sm">Nandi Hills Sunrise Ride</div>
          </div>
          <div className="text-right">
            <div className="text-[9px] text-zinc-400">Rollout in</div>
            <div className="font-mono font-black text-sm text-brand-amber">08:42</div>
          </div>
        </div>
        <div className="mx-4 mb-3 grid grid-cols-3 gap-1.5 text-center">
          {[
            { n: 3, label: 'Ready', c: 'text-brand-blue' },
            { n: 1, label: 'On the way', c: 'text-brand-amber' },
            { n: 1, label: 'No reply', c: 'text-zinc-400' },
          ].map(s => (
            <div key={s.label} className="py-1.5 rounded-lg bg-white/5">
              <div className={`font-black text-base ${s.c}`}>{s.n}</div>
              <div className="text-[9px] text-zinc-400">{s.label}</div>
            </div>
          ))}
        </div>
        <div className="px-4 space-y-1.5">
          {LOBBY_RIDERS.map((r, i) => (
            <div key={r.label} className="flex items-center justify-between p-2 rounded-lg bg-white/5">
              <div className="flex items-center gap-2 min-w-0">
                <span className="w-6 h-6 shrink-0 rounded-full flex items-center justify-center text-[9px] font-black text-white" style={{ backgroundColor: r.color }}>
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <div className="text-[11px] font-semibold text-white truncate">{r.label}</div>
                  <div className="text-[9px] text-zinc-400 truncate">{r.detail}</div>
                </div>
              </div>
              <span className={`text-[9px] font-bold px-2 py-0.5 rounded-full whitespace-nowrap ${STATUS_STYLE[r.status].className}`}>
                {STATUS_STYLE[r.status].text}
              </span>
            </div>
          ))}
        </div>
        <div className="mt-auto p-3 grid grid-cols-2 gap-2">
          <div className="py-2.5 rounded-xl bg-white/10 text-white text-center text-[11px] font-bold">+5 min</div>
          <div className="py-2.5 rounded-xl bg-brand-blue text-white text-center text-[11px] font-bold">Start now</div>
        </div>
      </div>
    );
  }

  // Steps 4 and 5 share the live map.
  const isComms = step === 5;
  return (
    <div className={base} aria-hidden={!active}>
      <div className="px-4 pt-3 pb-2 flex items-center justify-between text-white">
        <div>
          <div className="flex items-center gap-1.5 text-[10px] font-black uppercase tracking-wider text-brand-crimson">
            <span className="w-1.5 h-1.5 rounded-full bg-brand-crimson animate-pulse" /> Live ride
          </div>
          <div className="font-montserrat font-bold text-sm">Nandi Hills Sunrise Ride</div>
        </div>
        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-white/10">5 riders</span>
      </div>
      <div className="px-4 pb-2 grid grid-cols-3 gap-1.5 text-center">
        {[
          { label: 'Speed', value: '48', unit: 'km/h' },
          { label: 'Covered', value: '38.2', unit: 'km' },
          { label: 'To go', value: '21.8', unit: 'km' },
        ].map(s => (
          <div key={s.label} className="py-1.5 rounded-lg bg-white/5">
            <div className="text-[9px] uppercase font-bold text-zinc-400">{s.label}</div>
            <div className="font-black text-sm text-white">
              {s.value}
              <span className="text-[8px] text-zinc-400 ml-0.5">{s.unit}</span>
            </div>
          </div>
        ))}
      </div>

      <div className="relative flex-1 mx-3 rounded-2xl overflow-hidden border border-white/10">
        <RoadMap dim={isComms} />
        {!isComms && (
          <div className="absolute bottom-2 left-2 right-2 p-1.5 rounded-lg bg-[#161C33]/90 border border-brand-blue/40 text-zinc-200 text-[9px] flex items-center gap-1.5">
            <Truck className="w-3.5 h-3.5 text-brand-blue shrink-0" />
            <span className="truncate"><strong>Safety car</strong> · 350 m behind the group</span>
          </div>
        )}
        {isComms && (
          <div className="absolute top-2 left-2 right-2 p-2 rounded-xl bg-red-600 text-white shadow-xl flex items-center gap-2">
            <AlertTriangle className="w-4 h-4 shrink-0 animate-pulse" />
            <div className="min-w-0">
              <div className="text-[10px] font-black uppercase">SOS · Rider 4</div>
              <div className="text-[9px] text-red-100 truncate">Location shared with the group and safety car</div>
            </div>
          </div>
        )}
      </div>

      <div className="p-3 space-y-2">
        {isComms ? (
          <>
            <div className="flex gap-1.5 overflow-hidden">
              {[
                { icon: Fuel, text: 'Fuel stop' },
                { icon: Coffee, text: 'Chai break' },
                { icon: Hand, text: 'Regroup' },
              ].map(q => (
                <span key={q.text} className="flex items-center gap-1 px-2 py-1 rounded-full bg-white/10 text-white text-[10px] font-semibold whitespace-nowrap">
                  <q.icon className="w-3 h-3 text-brand-amber" /> {q.text}
                </span>
              ))}
            </div>
            <div className="grid grid-cols-[1fr_auto] gap-2">
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-white/5 border border-white/10 text-[10px] text-zinc-400">
                Message the group…
                <Send className="w-3.5 h-3.5 text-brand-blue" />
              </div>
              <div className="px-3 py-2 rounded-xl bg-red-600 text-white text-[10px] font-black flex items-center gap-1">
                <AlertTriangle className="w-3 h-3" /> SOS
              </div>
            </div>
          </>
        ) : (
          <div className="grid grid-cols-2 gap-2">
            <div className="py-2.5 rounded-xl bg-brand-blue text-white text-center text-[11px] font-bold">Ride Chat</div>
            <div className="py-2.5 rounded-xl bg-red-950/50 border border-red-900/60 text-red-400 text-center text-[11px] font-bold">SOS</div>
          </div>
        )}
      </div>
    </div>
  );
};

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
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-crimson to-brand-blue">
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
