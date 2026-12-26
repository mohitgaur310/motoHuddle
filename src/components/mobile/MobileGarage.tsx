import React, { useState } from 'react';
import { ChevronRight, CircleCheck } from 'lucide-react';
import { MOBILE_VEHICLES } from '../../data/mobileGarage';
import type { MobileVehicle } from '../../data/mobileGarage';
import { Accent, Pill, Section, SectionHeading } from './ui';

const STATS = [
  { value: 'Lobby', label: 'Check-in window', text: 'Riders check in before rollout', color: 'text-brand-blue-light' },
  { value: 'Live', label: 'Convoy map', text: 'See every rider on the route', color: 'text-brand-blue-light' },
  { value: 'SOS', label: 'Countdown alert', text: 'Pushed to the whole convoy', color: 'text-[#087B5B] dark:text-[#53E0AE]' },
  { value: 'Ride', label: 'Summary', text: 'Distance, time and avg speed', color: 'text-[#875A03] dark:text-[#FFD978]' },
];

const TIPS = [
  { title: 'Add a bike or a car', text: 'Pick the vehicle type, search for the model and add a photo.' },
  { title: 'Plate & nickname', text: 'Add the number plate and a nickname if you like. Your first vehicle is your primary.' },
  { title: 'Use it on rides', text: 'Choose your bike when you create a trip, or offer your car as the safety vehicle.' },
];

const tag = (v: MobileVehicle) => (v.primary ? `Primary · ${v.type}` : v.type);

export const MobileGarage: React.FC<{ onOpenDownload: () => void }> = ({ onOpenDownload }) => {
  const [selectedId, setSelectedId] = useState(MOBILE_VEHICLES[0].id);
  const index = MOBILE_VEHICLES.findIndex((v) => v.id === selectedId);
  const vehicle = MOBILE_VEHICLES[index];
  const position = `${index + 1} of ${MOBILE_VEHICLES.length}`;

  return (
    <Section id="digital-garage" className="bg-m-page pb-10 pt-3">
      <div className="mb-5 grid grid-cols-2 gap-px overflow-hidden rounded-[18px] border border-m-line bg-m-line">
        {STATS.map((s) => (
          <div key={s.value} className="bg-m-surface px-3 pb-3 pt-[13px]">
            <div className={`text-[28px] font-black leading-[30px] tracking-[-0.05em] ${s.color}`}>{s.value}</div>
            <div className="mt-1 text-[10px] font-bold uppercase leading-[15px] text-m-ink">{s.label}</div>
            <div className="mt-0.5 text-[11px] leading-4 text-m-muted">{s.text}</div>
          </div>
        ))}
      </div>

      <SectionHeading
        pill="Your garage"
        title={<>Digital Garage. <Accent>Bikes &amp; Safety Cars.</Accent></>}
        text="Add your bikes and cars to the garage on your profile, with a photo, model, number plate and nickname."
      />

      <div className="mt-5 rounded-[18px] border border-m-line bg-m-surface p-3">
        <div className="mb-[7px] flex items-center justify-between">
          <h3 className="text-[17px] font-bold tracking-[-0.02em] text-m-ink">My Garage</h3>
          <button
            type="button"
            onClick={onOpenDownload}
            className="h-11 rounded-[10px] bg-m-tint px-[9px] text-[11px] font-bold text-brand-blue-light"
          >
            + Add Vehicle
          </button>
        </div>
        <div className="space-y-[7px]">
          {MOBILE_VEHICLES.map((v) => (
            <button
              key={v.id}
              type="button"
              onClick={() => setSelectedId(v.id)}
              aria-pressed={v.id === selectedId}
              className={`flex w-full items-center gap-2 rounded-xl border border-m-line px-2 py-[7px] text-left ${
                v.id === selectedId ? 'bg-m-selected' : ''
              }`}
            >
              <img src={v.image} alt="" loading="lazy" className="h-[37px] w-[49px] shrink-0 rounded-[7px] object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-[13px] font-bold leading-[19px] text-m-ink">{v.name}</span>
                <span className="block truncate text-[11px] leading-[18px] text-m-muted">{v.plate ?? v.model}</span>
                <Pill>{tag(v)}</Pill>
              </span>
              <ChevronRight className="mr-1.5 h-4 w-4 shrink-0 text-m-muted" />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5 overflow-hidden rounded-[18px] border border-m-line bg-m-surface" aria-live="polite">
        <div className="relative">
          <img src={vehicle.image} alt={vehicle.name} loading="lazy" className="h-[153px] w-full object-cover" />
          <span className="absolute right-3 top-2 rounded-full bg-black/50 px-1.5 text-[10px] font-semibold leading-4 text-white">
            {index + 1}/{MOBILE_VEHICLES.length}
          </span>
        </div>
        <div className="p-3.5">
          <Pill className="uppercase">Garage · {vehicle.type}&nbsp; /&nbsp; {position}</Pill>
          <h3 className="mt-2 text-[22px] font-black leading-7 tracking-[-0.03em] text-m-ink">{vehicle.name}</h3>
          <p className="mb-2 mt-1.5 text-[13px] leading-5 text-m-muted">{vehicle.model}</p>
          <Pill>{tag(vehicle)}</Pill>
          <dl className="mt-2 grid grid-cols-2 gap-2">
            {[
              ['Model', vehicle.model],
              ['Plate', vehicle.plate ?? 'Not added'],
            ].map(([label, value]) => (
              <div key={label} className="rounded-[10px] border border-m-line p-2">
                <dt className="text-[9px] font-semibold uppercase leading-[14px] text-m-muted">{label}</dt>
                <dd className="mt-0.5 text-xs font-bold leading-4 text-m-ink">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <ul className="mt-5 space-y-2">
        {TIPS.map((t) => (
          <li key={t.title} className="flex gap-2.5 rounded-xl border border-m-line bg-m-surface p-3">
            <CircleCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#087B5B] dark:text-[#53E0AE]" />
            <div>
              <h4 className="text-[13px] font-bold leading-5 text-m-ink">{t.title}</h4>
              <p className="mt-0.5 text-xs leading-[18px] text-m-muted">{t.text}</p>
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
};
