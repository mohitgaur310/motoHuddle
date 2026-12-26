import React from 'react';
import {
  ArrowLeft, BatteryMedium, Calendar, Check, Clock, Coffee, Heart, MapPin, MessageCircle, Navigation, Phone as PhoneIcon,
  Plus, Search, Send, Signal, TriangleAlert, Truck, Users, Wifi, Wrench,
} from 'lucide-react';

/** Screens are laid out on a 372px-wide canvas and scaled down, so text stays sharp at any size. */
const CANVAS = 372;

export const Phone: React.FC<{
  width: number;
  height: number;
  label: string;
  children: React.ReactNode;
}> = ({ width, height, label, children }) => {
  const scale = width / CANVAS;
  return (
    <div
      role="img"
      aria-label={label}
      className="relative shrink-0 overflow-hidden shadow-[0_10px_24px_rgba(15,23,42,0.18)]"
      style={{ width, height, borderRadius: 52 * scale }}
    >
      <div
        aria-hidden="true"
        className="absolute left-0 top-0 origin-top-left bg-[#1B1C1E] p-[18px]"
        style={{ width: CANVAS, height: height / scale, transform: `scale(${scale})` }}
      >
        <div className="relative flex h-full flex-col overflow-hidden rounded-[38px] bg-[#111315] text-white">
          <div className="relative flex h-12 shrink-0 items-center justify-between px-7 text-[13px] font-semibold">
            9:41
            <span className="absolute left-1/2 top-3 h-6 w-28 -translate-x-1/2 rounded-full bg-black" />
            <span className="flex gap-1.5">
              <Signal className="h-3.5 w-3.5" />
              <Wifi className="h-3.5 w-3.5" />
              <BatteryMedium className="h-3.5 w-3.5" />
            </span>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
};

const TitleBar: React.FC<{ title: string; action?: string }> = ({ title, action }) => (
  <div className="relative flex h-12 shrink-0 items-center justify-center border-b border-white/5 text-[16px] font-bold">
    <ArrowLeft className="absolute left-4 h-4 w-4" />
    <span className={action ? 'pr-14 text-[15px]' : ''}>{title}</span>
    {action && (
      <span className="absolute right-3 rounded-full bg-[#EF4444] px-2.5 py-1 text-[10px]">{action}</span>
    )}
  </div>
);

const Avatar: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = 'bg-[#4B70F5]' }) => (
  <span className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[14px] font-bold ${className}`}>
    {children}
  </span>
);

const MESSAGES = [
  { icon: TriangleAlert, label: 'Puncture!', tone: 'bg-[#4A2225] text-[#FF8A8A]' },
  { icon: Coffee, label: 'Taking a break', tone: 'bg-[#232B47] text-[#8FA8FF]' },
  { icon: Clock, label: 'Wait up', tone: 'bg-[#5A4312] text-[#FFC94D] ring-2 ring-[#D99A1C]' },
  { icon: Wrench, label: 'Need a hand', tone: 'bg-[#232B47] text-[#8FA8FF]' },
];

const Pin: React.FC<{ x: number; y: number; className: string; children: React.ReactNode }> = ({ x, y, className, children }) => (
  <span
    className={`absolute flex h-6 w-6 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-white text-[11px] font-bold ${className}`}
    style={{ left: x, top: y }}
  >
    {children}
  </span>
);

export const LiveScreen: React.FC<{ sos?: boolean }> = ({ sos = false }) => (
  <>
    <TitleBar title="Nandi Hills Sunrise Ride" action="Complete Ride" />
    <div className="mx-3.5 my-2 grid shrink-0 grid-cols-2 rounded-lg bg-[#1C1D1F] text-center text-[12px] font-semibold leading-7">
      <span className="rounded-lg bg-[#303134]">Ride</span>
      <span className="text-zinc-400">Stops</span>
    </div>
    <div className="relative min-h-0 flex-1 overflow-hidden bg-[#1B1D23]">
      <svg viewBox="0 0 336 430" className="absolute left-0 top-0 h-[430px] w-[336px]" fill="none">
        <path d="M0 125 L336 195 M45 0 L110 430 M285 0 L315 430" stroke="#2A3036" strokeWidth="10" />
        <path d="M268 45 L160 225 L62 385" stroke="#4B70F5" strokeWidth="11" strokeLinecap="round" />
      </svg>
      <Pin x={268} y={45} className="bg-[#EF4444]">1</Pin>
      <Pin x={232} y={105} className="bg-[#4B70F5]">2</Pin>
      <Pin x={196} y={165} className="bg-[#4B70F5]">3</Pin>
      <Pin x={160} y={225} className="bg-[#4B70F5]"><Navigation className="h-3 w-3 fill-current" /></Pin>
      <Pin x={123} y={285} className={sos ? 'bg-[#EF4444] shadow-[0_0_0_8px_rgba(239,68,68,0.45)]' : 'bg-[#4B70F5]'}>4</Pin>
      <Pin x={87} y={344} className="bg-[#1B1D23]"><Truck className="h-3 w-3" /></Pin>
      {sos && (
        <div className="absolute inset-x-2 top-2 flex items-center gap-3 rounded-xl bg-[#EF4444] px-3 py-2">
          <TriangleAlert className="h-5 w-5" />
          <span className="flex-1">
            <span className="block text-[13px] font-bold">Rider 4 — SOS ACTIVE</span>
            <span className="block text-[10px]">Active for 0:42 · tap to view</span>
          </span>
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-[#EF4444]">
            <PhoneIcon className="h-3.5 w-3.5" />
          </span>
        </div>
      )}
      <span className="absolute right-2.5 top-[74px] flex h-8 w-8 items-center justify-center rounded-lg bg-[#2B2D33]"><Plus className="h-4 w-4" /></span>
      <span className="absolute right-2.5 top-[114px] flex h-8 w-8 items-center justify-center rounded-lg bg-[#4B70F5]"><Navigation className="h-4 w-4 fill-current" /></span>
      <span className="absolute bottom-3 right-2.5 flex h-11 w-11 items-center justify-center rounded-full bg-[#EF4444] text-[11px] font-bold">SOS</span>
    </div>
    <div className="shrink-0 rounded-t-2xl bg-[#2A2A2B] px-3.5 pb-5 pt-2">
      <div className="mx-auto mb-2 h-1 w-9 rounded-full bg-zinc-300" />
      <div className="flex justify-between text-[10px] font-semibold text-zinc-300">
        PROGRESS <span className="text-[#6E8CFF]">63% OF ROUTE</span>
      </div>
      <div className="my-1 text-[11px] text-zinc-400">21.8 km left · ETA 6:12 AM</div>
      <div className="h-1.5 rounded-full bg-zinc-600"><div className="h-full w-[63%] rounded-full bg-[#4B70F5]" /></div>
      <div className="mb-2 mt-2.5 text-[13px] font-bold">Quick Messages</div>
      <div className="flex gap-2 overflow-hidden">
        {MESSAGES.map(({ icon: Icon, label, tone }) => (
          <span key={label} className={`m-0.5 flex shrink-0 items-center gap-1.5 rounded-lg px-2.5 py-1.5 text-[11px] font-semibold ${tone}`}>
            <Icon className="h-3 w-3" />
            {label}
          </span>
        ))}
      </div>
    </div>
  </>
);

export const PlanScreen: React.FC = () => (
  <>
    <TitleBar title="Create Ride" />
    <div className="flex-1 space-y-3 p-4">
      <div className="text-[17px] font-bold">Nandi Hills Sunrise Ride</div>
      {[
        { icon: MapPin, label: 'Destination', value: 'Nandi Hills, Karnataka' },
        { icon: Calendar, label: 'Date', value: 'Sunday' },
        { icon: Clock, label: 'Start time', value: '4:45 AM' },
        { icon: Users, label: 'Meeting point', value: 'Hebbal, Bengaluru' },
        { icon: Coffee, label: 'Stops', value: '2 stops added' },
        { icon: Truck, label: 'Safety vehicle', value: 'Safety Car' },
      ].map(({ icon: Icon, label, value }) => (
        <div key={label} className="flex items-center gap-3 rounded-xl bg-[#202224] p-3">
          <Icon className="h-5 w-5 text-[#6E8CFF]" />
          <div>
            <div className="text-[11px] text-zinc-400">{label}</div>
            <div className="text-[14px] font-semibold">{value}</div>
          </div>
        </div>
      ))}
    </div>
    <div className="m-4 mb-7 rounded-xl bg-[#4B70F5] py-3 text-center text-[14px] font-bold">Create ride</div>
  </>
);

export const InviteScreen: React.FC = () => (
  <>
    <TitleBar title="Invite Friends" />
    <div className="p-4">
      <div className="flex items-center justify-between text-[16px] font-bold">
        Invite Friends
        <span className="rounded-full bg-[#1B2547] px-2.5 py-1 text-[11px] text-[#6E8CFF]">12 Suggested</span>
      </div>
      <div className="mb-4 mt-3 flex items-center gap-3 rounded-xl bg-[#202224] p-3 text-[13px] text-zinc-400">
        <Search className="h-4 w-4" /> Search by name or phone…
      </div>
      <div className="space-y-4">
        {[2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="flex items-center gap-3">
            <Avatar>{n}</Avatar>
            <span className="flex-1">
              <span className="block text-[14px] font-bold">Rider {n}</span>
              <span className="block text-[11px] text-zinc-400">Suggested rider</span>
            </span>
            <span
              className={`rounded-full border px-3 py-1.5 text-[11px] font-semibold ${
                n < 5 ? 'border-zinc-600 bg-[#26282A] text-zinc-300' : 'border-[#4B70F5] px-5 text-[#6E8CFF]'
              }`}
            >
              {n < 5 ? 'Invite Sent' : 'Invite'}
            </span>
          </div>
        ))}
      </div>
    </div>
  </>
);

export const LobbyScreen: React.FC = () => (
  <>
    <TitleBar title="Ride Lobby" />
    <div className="flex-1 p-4">
      <div className="rounded-xl bg-[#202224] p-4">
        <div className="text-[16px] font-bold">Nandi Hills Sunrise Ride</div>
        <div className="mt-1 text-[12px] text-zinc-400">4 of 6 riders ready</div>
        <div className="mt-3 h-1.5 rounded-full bg-zinc-600"><div className="h-full w-2/3 rounded-full bg-[#53E0AE]" /></div>
      </div>
      <div className="mt-5 space-y-4">
        {[1, 2, 3, 4, 5, 6].map((n) => (
          <div key={n} className="flex items-center gap-3">
            <Avatar>{n}</Avatar>
            <span className="flex-1 text-[14px] font-bold">{n === 1 ? 'You (Host)' : `Rider ${n}`}</span>
            <span
              className={`flex items-center gap-1 rounded-full px-3 py-1.5 text-[11px] font-semibold ${
                n < 5 ? 'bg-[#12362B] text-[#53E0AE]' : 'bg-[#26282A] text-zinc-400'
              }`}
            >
              {n < 5 && <Check className="h-3 w-3" />}
              {n < 5 ? 'Ready' : 'Waiting'}
            </span>
          </div>
        ))}
      </div>
    </div>
    <div className="m-4 mb-7 rounded-xl bg-[#4B70F5] py-3 text-center text-[14px] font-bold">Start ride</div>
  </>
);

export const MessagesScreen: React.FC = () => (
  <>
    <TitleBar title="Quick Messages" />
    <div className="flex flex-1 flex-col p-4">
      <div className="grid grid-cols-2 gap-3">
        {MESSAGES.map(({ icon: Icon, label, tone }) => (
          <span key={label} className={`flex flex-col gap-3 rounded-xl p-4 text-[14px] font-semibold ${tone}`}>
            <Icon className="h-5 w-5" />
            {label}
          </span>
        ))}
      </div>
      <div className="mt-5 flex items-center gap-3 rounded-xl bg-[#202224] p-3 text-[13px]">
        <Avatar>3</Avatar>
        <span><b className="block">Rider 3</b>Wait up</span>
      </div>
      <div className="flex flex-1 flex-col items-center justify-center gap-4 text-[12px] text-zinc-400">
        <span className="flex h-28 w-28 items-center justify-center rounded-full bg-[#EF4444] text-[26px] font-black text-white shadow-[0_0_0_14px_rgba(239,68,68,0.25)]">
          SOS
        </span>
        <span className="mt-2">Alerts everyone in the convoy</span>
      </div>
    </div>
  </>
);

export const FeedScreen: React.FC = () => (
  <>
    <div className="px-4 pt-2">
      <div className="flex items-center gap-3 rounded-xl bg-[#202224] p-3 text-[13px] text-zinc-400">
        <Search className="h-4 w-4" /> Search
      </div>
    </div>
    <div className="flex shrink-0 gap-4 overflow-hidden border-b border-white/5 px-5 py-3 text-center text-[10px] font-semibold">
      {['#3F3F46', '#F59E0B', '#22C55E', '#EC4899', '#4B70F5'].map((ring, i) => (
        <span key={ring} className="shrink-0">
          <span className="mb-1.5 flex h-[60px] w-[60px] items-center justify-center rounded-full border-[3px] bg-[#26282A] text-[15px]" style={{ borderColor: ring }}>
            {i === 0 ? <Users className="h-5 w-5 text-zinc-400" /> : i + 1}
          </span>
          {i === 0 ? 'My status' : `Rider ${i + 1}`}
        </span>
      ))}
    </div>
    <div className="px-4 py-3">
      <div className="flex items-center gap-3">
        <Avatar className="bg-gradient-to-br from-[#F59E0B] to-[#4B70F5]">SR</Avatar>
        <span>
          <span className="block text-[14px] font-bold">Sunrise Riders Club</span>
          <span className="block text-[11px] text-zinc-400">Nandi Hills · by Rider 3 · 2h</span>
        </span>
      </div>
      <p className="mt-2.5 text-[12px] leading-[18px]">Sunday sunrise run done. 18 riders, one puncture, zero stragglers.</p>
    </div>
    <img
      src="https://images.unsplash.com/photo-1558981403-c5f9899a28bc?auto=format&fit=crop&w=600&q=80"
      alt=""
      loading="lazy"
      className="h-[240px] w-full shrink-0 object-cover"
    />
    <div className="relative flex-1 px-4 py-3">
      <div className="flex gap-5 text-[12px] text-zinc-300">
        <span className="flex items-center gap-1.5 text-[#FF5A66]"><Heart className="h-4 w-4 fill-current" /> 128</span>
        <span className="flex items-center gap-1.5"><MessageCircle className="h-4 w-4" /> 24</span>
        <span className="flex items-center gap-1.5"><Send className="h-4 w-4" /> 6</span>
      </div>
      <p className="mt-2 text-[11px] leading-4"><b>Rider 4</b> Best ride of the month. Same time next week?</p>
      <span className="absolute bottom-6 right-4 flex h-14 w-14 items-center justify-center rounded-full bg-[#4B70F5]"><Plus className="h-6 w-6" /></span>
    </div>
  </>
);
