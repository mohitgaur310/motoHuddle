import React, { useState } from 'react';
import { Clock, Eye, MapPin } from 'lucide-react';
import { MOBILE_PLACES, PLACE_CATEGORIES } from '../../data/mobilePlaces';
import type { MobilePlace, PlaceCategory } from '../../data/mobilePlaces';
import { Accent, Section, SectionHeading } from './ui';

const DIFFICULTY_TONE: Record<MobilePlace['difficulty'], string> = {
  Easy: 'bg-[#D7F7E9] text-[#08664B] dark:bg-[#12362B] dark:text-[#82E7C9]',
  Medium: 'bg-[#FFF0C2] text-[#805107] dark:bg-[#3A2F10] dark:text-[#FFD978]',
  Hard: 'bg-[#FEE2E2] text-[#991B1B] dark:bg-[#431A1D] dark:text-[#FF9C9C]',
};

const PlaceCard: React.FC<{ place: MobilePlace }> = ({ place }) => {
  const [open, setOpen] = useState(false);

  return (
    <article className="overflow-hidden rounded-[18px] border border-m-line bg-m-surface">
      <img src={place.image} alt={place.name} loading="lazy" className="h-[148px] w-full object-cover" />
      <div className="p-3.5">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[21px] font-black leading-[26px] tracking-[-0.02em] text-m-ink">{place.name}</h3>
          <div className="flex shrink-0 gap-1.5 text-[10px] font-bold">
            <span className={`flex h-6 items-center rounded-full px-[9px] uppercase ${DIFFICULTY_TONE[place.difficulty]}`}>
              {place.difficulty}
            </span>
            {place.rating && (
              <span className="flex h-6 items-center rounded-full bg-[#EDF0F5] px-[9px] text-[#0F172A] dark:bg-[#2C2C2C] dark:text-white">
                ★ {place.rating}
              </span>
            )}
          </div>
        </div>
        <p className="mt-[7px] text-[13px] leading-5 text-m-muted">{place.subtitle}</p>
        {place.recommended && (
          <p className="mt-1.5 flex items-center gap-[7px] text-xs font-semibold leading-5 text-m-ink">
            <Clock className="h-3.5 w-3.5 text-[#95600A] dark:text-[#FFD978]" />
            Recommended: {place.recommended}
          </p>
        )}
        {open && (
          <div id={`place-${place.id}`} className="mt-2 text-[13px] leading-[19px] text-m-muted">
            <p>{place.details}</p>
            <p className="mt-1 text-[10px] leading-4">
              Photo:{' '}
              <a href={place.credit.url} target="_blank" rel="noreferrer" className="underline">
                {place.credit.author}, {place.credit.license}
              </a>
            </p>
          </div>
        )}
        <div className="mt-1.5 grid grid-cols-2 gap-2 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            aria-controls={`place-${place.id}`}
            className="flex h-11 items-center justify-center gap-1.5 rounded-[10px] border border-m-line text-m-ink"
          >
            <Eye className="h-3.5 w-3.5" />
            {open ? 'Hide details' : 'Details'}
          </button>
          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place.mapsQuery)}`}
            target="_blank"
            rel="noreferrer"
            className="flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-brand-blue-light text-white"
          >
            <MapPin className="h-3.5 w-3.5" />
            Open in Maps
          </a>
        </div>
      </div>
    </article>
  );
};

export const MobilePlaces: React.FC<{ onOpenDownload: () => void }> = ({ onOpenDownload }) => {
  const [category, setCategory] = useState<PlaceCategory>('popular');
  const places = MOBILE_PLACES.filter((p) => p.categories.includes(category));
  const current = PLACE_CATEGORIES.find((c) => c.id === category)!;

  return (
    <Section id="scenic-routes" className="bg-m-raised pb-5 pt-5">
      <SectionHeading
        pill="Explore in the app"
        pillTone="amber"
        title={<>Popular Places <Accent>to Ride To.</Accent></>}
        text="Top destinations riders search and plan trips around."
      />
      <div className="mt-5 flex flex-wrap gap-1.5">
        {PLACE_CATEGORIES.map((c) => (
          <button
            key={c.id}
            type="button"
            onClick={() => setCategory(c.id)}
            aria-pressed={c.id === category}
            className={`h-8 rounded-full border px-3.5 text-[10px] font-semibold uppercase ${
              c.id === category
                ? 'border-brand-blue-light bg-brand-blue-light text-white'
                : 'border-m-line bg-m-surface text-m-muted'
            }`}
          >
            {c.label} {c.count}
          </button>
        ))}
      </div>
      <div className="mt-5 space-y-4">
        {places.map((place) => (
          <PlaceCard key={place.id} place={place} />
        ))}
        {places.length === 0 && (
          <div className="rounded-[18px] border border-m-line bg-m-surface p-5 text-center">
            <p className="text-[13px] leading-5 text-m-muted">
              Browse all {current.count} {current.label.toLowerCase()} in the app.
            </p>
            <button
              type="button"
              onClick={onOpenDownload}
              className="mt-3 h-11 rounded-[10px] bg-brand-blue-light px-5 text-xs font-bold text-white"
            >
              Get the app
            </button>
          </div>
        )}
      </div>
    </Section>
  );
};
