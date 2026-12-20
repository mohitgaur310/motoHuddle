import React from 'react';
import {
  Plus,
  Minus,
  Navigation,
  AlertTriangle,
  MapPin,
  Calendar,
  Clock,
  Check,
  Truck,
  Coffee,
  Hand,
  Pencil,
  ArrowLeft,
  Locate,
  Search,
  Share2,
  MoreVertical,
  Bike,
  Phone,
  ImagePlus,
} from 'lucide-react';

/** Which app screen to show: 1 Plan, 2 Invite, 3 Lobby, 4 Live ride, 5 Live ride + SOS. */
export type StepId = 1 | 2 | 3 | 4 | 5;

// ---------------------------------------------------------------------------
// Phone mockup: mirrors the MotoHuddle app's dark theme and real screens
// (Plan Group Ride, Invite Friends, Ride Details lobby, Live ride + SOS).
// Colours are the app's AppColors.dark values. Riders are numbered only.
// ---------------------------------------------------------------------------

const APP = {
  bg: '#111315',
  input: '#202020',
  box: '#2C2C2C',
  text: '#FFFFFF',
  grey: '#A4A4A4',
  border: 'rgba(255,255,255,0.10)',
  blue: '#4B70F5',
  blueTint: 'rgba(75,112,245,0.12)',
  green: '#22C55E',
  red: '#EF4444',
  amber: '#F59E0B',
};

const LOBBY_RIDERS = {
  ready: ['You (Host)', 'Rider 2', 'Rider 3'],
  pending: [
    { label: 'Rider 4', sub: '12 MINS AWAY' },
    { label: 'Rider 5', sub: 'ON THE WAY' },
  ],
};

// Same three quick messages as the app (features/rideAnnounce), plus Custom.
const QUICK_MESSAGES = [
  { id: 'puncture', title: 'Puncture!', icon: AlertTriangle, color: APP.red },
  { id: 'break', title: 'Taking a break', icon: Coffee, color: APP.blue },
  { id: 'wait', title: 'Wait up', icon: Hand, color: APP.amber },
  { id: 'custom', title: 'Custom', icon: Pencil, color: APP.blue },
];

// Rider pins along the road on the live map (percent of the map area).
const LIVE_PINS = [
  { id: 'r2', label: '2', x: 70, y: 26 },
  { id: 'r3', label: '3', x: 60, y: 38 },
  { id: 'you', label: '', x: 48, y: 51 },
  { id: 'r4', label: '4', x: 37, y: 63 },
  { id: 'car', label: '', x: 26, y: 75 },
];

const Avatar: React.FC<{ text: string; size?: number; solid?: boolean }> = ({ text, size = 30, solid }) => (
  <span
    className="shrink-0 rounded-full flex items-center justify-center font-bold"
    style={{
      width: size,
      height: size,
      fontSize: size * 0.4,
      backgroundColor: solid ? APP.blue : APP.blueTint,
      color: solid ? '#fff' : APP.blue,
    }}
  >
    {text}
  </span>
);

/** App header row: back arrow, centred title, optional right slot. */
const AppHeader: React.FC<{ title: string; right?: React.ReactNode; bordered?: boolean }> = ({ title, right, bordered }) => (
  <div
    className="flex items-center justify-between px-3 py-2"
    style={bordered ? { borderBottom: `1px solid ${APP.border}` } : undefined}
  >
    <ArrowLeft className="w-4 h-4 text-white shrink-0" />
    <span className="flex-1 mx-2 text-center text-[13px] font-bold text-white truncate">{title}</span>
    <div className="shrink-0 min-w-[16px] flex justify-end">{right}</div>
  </div>
);

const MapCanvas: React.FC<{ sos?: boolean; compact?: boolean }> = ({ sos, compact }) => (
  <div className="absolute inset-0" style={{ backgroundColor: '#1B1E23' }}>
    <svg className="absolute inset-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
      {/* faint side streets */}
      <path d="M 0 30 L 100 45" stroke="#262A31" strokeWidth="2.5" />
      <path d="M 10 0 L 35 100" stroke="#262A31" strokeWidth="2" />
      <path d="M 80 0 L 95 100" stroke="#262A31" strokeWidth="2" />
      {/* route */}
      <path d="M 18 88 C 30 76, 34 66, 45 54 C 56 42, 60 34, 80 14" fill="none" stroke={APP.blue} strokeWidth={compact ? 2.2 : 2.8} strokeLinecap="round" />
    </svg>
    {!compact && (
      <>
        {/* destination pin (red, as in the app) */}
        <span className="absolute -translate-x-1/2 -translate-y-full w-5 h-5 rounded-full border-2 border-white flex items-center justify-center" style={{ left: '80%', top: '15%', backgroundColor: APP.red }}>
          <MapPin className="w-2.5 h-2.5 text-white" />
        </span>
        {LIVE_PINS.map(p => (
          <span key={p.id} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${p.x}%`, top: `${p.y}%` }}>
            {p.id === 'you' ? (
              <span className="w-6 h-6 rounded-full flex items-center justify-center shadow-lg" style={{ backgroundColor: APP.blue, boxShadow: `0 0 0 4px ${APP.blueTint}` }}>
                <Navigation className="w-3 h-3 text-white" fill="currentColor" />
              </span>
            ) : p.id === 'car' ? (
              <span className="w-5 h-5 rounded-full border-2 border-white flex items-center justify-center" style={{ backgroundColor: APP.box }}>
                <Truck className="w-2.5 h-2.5 text-white" />
              </span>
            ) : (
              <span className="relative block">
                {sos && p.id === 'r4' && <span className="absolute -inset-2 rounded-full animate-ping" style={{ backgroundColor: 'rgba(239,68,68,0.45)' }} />}
                <span
                  className="relative w-5 h-5 rounded-full border-2 border-white flex items-center justify-center text-[8px] font-bold text-white"
                  style={{ backgroundColor: sos && p.id === 'r4' ? APP.red : APP.blue }}
                >
                  {p.label}
                </span>
              </span>
            )}
          </span>
        ))}
      </>
    )}
    {compact && (
      <>
        <span className="absolute w-3 h-3 rounded-full border-2 border-white" style={{ left: '17%', top: '84%', backgroundColor: APP.green }} />
        <span className="absolute w-3 h-3 rounded-full border-2 border-white" style={{ left: '78%', top: '10%', backgroundColor: APP.red }} />
      </>
    )}
  </div>
);

/** One screen of the phone mockup per step. All are stacked and cross-fade. */
export const PhoneScreen: React.FC<{ step: StepId; active: boolean }> = ({ step, active }) => {
  const base = `absolute inset-0 flex flex-col transition-all duration-500 ${
    active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
  }`;

  // 1 — Plan Group Ride (CreateTrip)
  if (step === 1) {
    const fields = [
      { label: 'Trip Name', value: 'Nandi Hills Sunrise Ride' },
      { label: 'Meetup Location', value: 'Hebbal Flyover, Bengaluru', icon: Locate },
      { label: 'Destination', value: 'Nandi Hills', icon: MapPin },
      { label: 'Dates', value: '17 Jan 2027 - 17 Jan 2027', icon: Calendar },
      { label: 'Meetup Time', value: '05:00 AM', icon: Clock },
    ];
    return (
      <div className={base} aria-hidden={!active}>
        <AppHeader title="Plan Group Ride" />
        <div className="flex-1 overflow-hidden px-3 pt-1 space-y-2">
          {fields.map(f => (
            <div key={f.label} className="space-y-1">
              <div className="text-[10px] font-semibold text-white">{f.label}</div>
              <div className="flex items-center justify-between px-2.5 py-2 rounded-[10px]" style={{ backgroundColor: APP.input, border: `1px solid ${APP.border}` }}>
                <span className="text-[10px] text-white truncate">{f.value}</span>
                {f.icon && <f.icon className="w-3 h-3 shrink-0" style={{ color: APP.grey }} />}
              </div>
            </div>
          ))}
          <div className="space-y-1">
            <div className="text-[10px] font-semibold text-white">Cover image</div>
            <div className="h-12 rounded-[10px] flex items-center justify-center gap-1.5 text-[9px]" style={{ border: `1.5px dashed ${APP.border}`, color: APP.grey }}>
              <ImagePlus className="w-3.5 h-3.5" /> Add a cover photo for your ride
            </div>
          </div>
          {[
            { label: 'Food Included', on: true },
            { label: 'Stay Included', on: false },
            { label: 'This ride needs a safety vehicle', on: true },
          ].map(t => (
            <div key={t.label} className="flex items-center justify-between py-0.5">
              <span className="text-[10px] font-semibold text-white">{t.label}</span>
              <span className="w-7 h-4 rounded-full relative" style={{ backgroundColor: t.on ? APP.blue : APP.box }}>
                <span className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${t.on ? 'left-3.5' : 'left-0.5'}`} />
              </span>
            </div>
          ))}
        </div>
        <div className="p-3">
          <div className="py-2.5 rounded-[10px] text-white text-center text-[11px] font-bold" style={{ backgroundColor: APP.blue }}>
            Create Ride →
          </div>
        </div>
      </div>
    );
  }

  // 2 — Invite Friends
  if (step === 2) {
    const users = [
      { n: '2', sent: true },
      { n: '3', sent: true },
      { n: '4', sent: true },
      { n: '5', sent: false },
      { n: '6', sent: false },
    ];
    return (
      <div className={base} aria-hidden={!active}>
        <AppHeader title="Invite Friends" bordered />
        <div className="px-3 pt-3">
          <div className="flex items-center justify-between mb-2">
            <span className="text-[13px] font-bold text-white">Invite Friends</span>
            <span className="px-2 py-0.5 rounded-full text-[9px] font-semibold" style={{ backgroundColor: APP.blueTint, color: APP.blue }}>
              12 Suggested
            </span>
          </div>
          <div className="flex items-center gap-2 h-8 px-2.5 rounded-xl mb-2" style={{ backgroundColor: APP.input }}>
            <Search className="w-3 h-3" style={{ color: APP.grey }} />
            <span className="text-[10px]" style={{ color: APP.grey }}>Search by name or phone...</span>
          </div>
          {users.map(u => (
            <div key={u.n} className="flex items-center gap-2 py-1.5">
              <Avatar text={u.n} size={30} solid />
              <div className="flex-1 min-w-0">
                <div className="text-[11px] font-bold text-white">Rider {u.n}</div>
                <div className="text-[9px]" style={{ color: APP.grey }}>Suggested rider</div>
              </div>
              <span
                className="min-w-[56px] text-center px-2 py-1 rounded-full text-[9px] font-semibold"
                style={
                  u.sent
                    ? { border: `1.5px solid ${APP.border}`, backgroundColor: APP.input, color: APP.grey }
                    : { border: `1.5px solid ${APP.blue}`, color: APP.blue }
                }
              >
                {u.sent ? 'Invite Sent' : 'Invite'}
              </span>
            </div>
          ))}
        </div>
      </div>
    );
  }

  // 3 — Ride Details (HostRideLobby)
  if (step === 3) {
    const r = 34;
    const circ = 2 * Math.PI * r;
    return (
      <div className={base} aria-hidden={!active}>
        <AppHeader
          title="Ride Details"
          right={
            <span className="flex items-center gap-1.5">
              <span className="w-5 h-5 rounded-full flex items-center justify-center" style={{ backgroundColor: APP.blue }}>
                <Share2 className="w-2.5 h-2.5 text-white" />
              </span>
              <MoreVertical className="w-3.5 h-3.5 text-white" />
            </span>
          }
        />
        <div className="flex-1 overflow-hidden px-3">
          <div className="text-[15px] font-bold text-white leading-tight mt-1">Nandi Hills Sunrise Ride</div>
          <div className="text-[9px] font-semibold uppercase tracking-wider mt-1" style={{ color: APP.blue }}>• 60 km route</div>
          <div className="text-[9px] font-semibold mt-0.5" style={{ color: APP.green }}>• Waiting for riders to join...</div>

          <div className="flex flex-col items-center mt-2">
            <div className="relative w-[84px] h-[84px]">
              <svg width="84" height="84" className="-rotate-90">
                <circle cx="42" cy="42" r={r} stroke="rgba(75,112,245,0.18)" strokeWidth="5" fill="none" />
                <circle cx="42" cy="42" r={r} stroke={APP.blue} strokeWidth="5" fill="none" strokeLinecap="round" strokeDasharray={circ} strokeDashoffset={circ * (1 - 0.58)} />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-[17px] font-bold" style={{ color: APP.blue }}>08:42</span>
                <span className="text-[6px] font-semibold tracking-widest" style={{ color: APP.grey }}>RIDE STARTS IN</span>
              </div>
            </div>
            <span className="mt-1.5 px-3 py-1 rounded-full text-[8px] font-bold tracking-wide" style={{ backgroundColor: APP.blueTint, color: APP.blue }}>
              3/5 RIDERS CHECKED IN
            </span>
          </div>

          <div className="relative h-[52px] mt-2 rounded-xl overflow-hidden">
            <MapCanvas compact />
            <span className="absolute top-1.5 left-1.5 flex items-center gap-1 px-2 py-1 rounded-full text-[8px] font-semibold text-white" style={{ backgroundColor: APP.box }}>
              <MapPin className="w-2.5 h-2.5" style={{ color: APP.blue }} /> Hebbal Flyover, Bengaluru
            </span>
          </div>

          <div className="flex items-center gap-2 mt-2.5 mb-1.5">
            <span className="text-[8px] font-bold tracking-wide" style={{ color: APP.grey }}>READY TO RIDE ({LOBBY_RIDERS.ready.length})</span>
            <span className="flex-1 h-px" style={{ backgroundColor: APP.border }} />
          </div>
          {LOBBY_RIDERS.ready.map((name, i) => (
            <div key={name} className="flex items-center gap-2 px-2.5 py-1.5 mb-1.5 rounded-[12px]" style={{ backgroundColor: APP.box }}>
              <Avatar text={i === 0 ? 'Y' : String(i + 1)} size={24} />
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold text-white truncate">{name}</div>
                <div className="flex items-center gap-0.5 text-[7px] font-semibold tracking-wide" style={{ color: APP.blue }}>
                  <Check className="w-2 h-2" /> CHECKED IN
                </div>
              </div>
              <span className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: APP.blue }}>
                <Check className="w-2.5 h-2.5 text-white" />
              </span>
            </div>
          ))}
          <div className="flex items-center gap-2 mt-2 mb-1.5">
            <span className="text-[8px] font-bold tracking-wide" style={{ color: APP.grey }}>YET TO CHECK-IN</span>
            <span className="flex-1 h-px" style={{ backgroundColor: APP.border }} />
          </div>
          {LOBBY_RIDERS.pending.map(p => (
            <div key={p.label} className="flex items-center gap-2 px-2.5 py-1.5 mb-1.5 rounded-[12px]" style={{ backgroundColor: APP.box }}>
              <Avatar text={p.label.slice(-1)} size={24} />
              <div className="flex-1 min-w-0">
                <div className="text-[10px] font-semibold text-white truncate">{p.label}</div>
                <div className="text-[7px] font-semibold tracking-wide" style={{ color: APP.grey }}>{p.sub}</div>
              </div>
              <Bike className="w-4 h-4" style={{ color: '#6B7280' }} />
            </div>
          ))}
        </div>
        <div className="p-3 grid grid-cols-2 gap-2" style={{ backgroundColor: APP.bg }}>
          <div className="py-2.5 rounded-2xl text-center text-[11px] font-semibold" style={{ backgroundColor: APP.blueTint, color: APP.blue }}>Extend Time</div>
          <div className="py-2.5 rounded-2xl text-center text-[11px] font-semibold text-white" style={{ backgroundColor: APP.blue }}>Begin Ride</div>
        </div>
      </div>
    );
  }

  // 4 & 5 — Live ride (RideLive). Step 5 adds the SOS banner and a sent quick message.
  const isSos = step === 5;
  return (
    <div className={base} aria-hidden={!active}>
      <AppHeader
        title="Nandi Hills Sunrise Ride"
        right={<span className="px-2 py-1 rounded-2xl text-[8px] font-bold text-white whitespace-nowrap" style={{ backgroundColor: APP.red }}>Complete Ride</span>}
      />
      {/* Ride / Stops tabs */}
      <div className="mx-3 mb-1.5 p-0.5 rounded-xl flex gap-0.5" style={{ backgroundColor: APP.input }}>
        <span className="flex-1 text-center py-1 rounded-[10px] text-[9px] font-semibold text-white" style={{ backgroundColor: APP.box }}>Ride</span>
        <span className="flex-1 text-center py-1 rounded-[10px] text-[9px] font-semibold" style={{ color: APP.grey }}>Stops</span>
      </div>

      <div className="relative flex-1">
        <MapCanvas sos={isSos} />

        {/* SOS banner (features/sos SOSBanner) */}
        {isSos && (
          <div className="absolute top-2 left-2 right-2 flex items-center gap-2 px-2.5 py-2 rounded-xl text-white shadow-xl" style={{ backgroundColor: APP.red }}>
            <span className="text-sm leading-none">🚨</span>
            <div className="flex-1 min-w-0">
              <div className="text-[10px] font-bold truncate">Rider 4 — SOS ACTIVE</div>
              <div className="text-[8px] opacity-90">Active for 0:42 · tap to view</div>
            </div>
            <span className="w-6 h-6 rounded-full bg-white flex items-center justify-center">
              <Phone className="w-3 h-3" style={{ color: APP.red }} />
            </span>
          </div>
        )}

        {/* Map controls: zoom, locate, add stop */}
        <div className="absolute right-2 top-14 flex flex-col items-center gap-1.5">
          <div className="rounded-2xl overflow-hidden flex flex-col" style={{ backgroundColor: '#1F2937' }}>
            <Plus className="w-3.5 h-3.5 m-1.5 text-white" />
            <span className="h-px" style={{ backgroundColor: 'rgba(255,255,255,0.15)' }} />
            <Minus className="w-3.5 h-3.5 m-1.5 text-white" />
          </div>
          <span className="w-7 h-7 rounded-lg flex items-center justify-center" style={{ backgroundColor: APP.blue }}>
            <Navigation className="w-3.5 h-3.5 text-white" fill="currentColor" />
          </span>
          <span className="w-7 h-7 rounded-lg bg-white flex items-center justify-center">
            <MapPin className="w-3.5 h-3.5" style={{ color: APP.blue }} fill="currentColor" />
          </span>
        </div>

        {/* Floating SOS button (hold 2s in the app) */}
        <span className="absolute right-2 bottom-2 w-10 h-10 rounded-full flex items-center justify-center text-white text-[9px] font-extrabold" style={{ backgroundColor: APP.red, boxShadow: '0 4px 10px rgba(239,68,68,0.45)' }}>
          SOS
        </span>
      </div>

      {/* Bottom sheet */}
      <div className="rounded-t-2xl px-3 pt-1.5 pb-3 -mt-2 relative" style={{ backgroundColor: APP.box }}>
        <span className="block mx-auto w-8 h-1 rounded-full mb-2" style={{ backgroundColor: '#CACACA' }} />
        <div className="flex items-center justify-between">
          <span className="text-[8px] font-bold tracking-wide" style={{ color: APP.grey }}>PROGRESS</span>
          <span className="text-[8px] font-bold tracking-wide" style={{ color: APP.blue }}>63% OF ROUTE</span>
        </div>
        <div className="text-[9px] mt-0.5 mb-1" style={{ color: APP.grey }}>21.8 km left · ETA 6:12 AM</div>
        <div className="h-1.5 rounded overflow-hidden" style={{ backgroundColor: APP.border }}>
          <div className="h-full rounded" style={{ width: '63%', backgroundColor: APP.blue }} />
        </div>
        <div className="flex justify-between text-[8px] mt-0.5" style={{ color: APP.grey }}>
          <span>Start</span>
          <span>Destination</span>
        </div>
        <div className="flex items-center justify-between mt-2 mb-1.5">
          <span className="text-[11px] font-bold text-white">Quick Messages</span>
          <span className="flex -space-x-1.5">
            {['Y', '2', '3', '4'].map(a => (
              <span key={a} className="w-4 h-4 rounded-full flex items-center justify-center text-[7px] font-bold text-white" style={{ backgroundColor: APP.blue, border: `1.5px solid ${APP.box}` }}>
                {a}
              </span>
            ))}
          </span>
        </div>
        <div className="flex gap-1.5 overflow-hidden">
          {QUICK_MESSAGES.map(q => {
            const sent = isSos && q.id === 'wait';
            return (
              <span
                key={q.id}
                className="flex items-center gap-1 pl-1 pr-2 py-1 rounded-[10px] whitespace-nowrap transition-all"
                style={{
                  backgroundColor: q.color + (sent ? '55' : '1F'),
                  outline: sent ? `1.5px solid ${q.color}` : undefined,
                }}
              >
                <span className="w-4 h-4 rounded-full flex items-center justify-center" style={{ backgroundColor: q.color + '38' }}>
                  <q.icon className="w-2.5 h-2.5" style={{ color: q.color }} />
                </span>
                <span className="text-[9px] font-semibold text-white">{q.title}</span>
              </span>
            );
          })}
        </div>
      </div>
    </div>
  );
};
