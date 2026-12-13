import React, { useState } from 'react';
import { 
  Wrench, 
  Users, 
  Heart, 
  MessageSquare, 
  CheckCircle, 
  Camera,
  UserPlus,
  Megaphone,
  Search,
  ChevronRight,
  Bike,
  Car
} from 'lucide-react';
import { GARAGE_BIKES, garageTitle, garageMeta, garageTag } from '../data/garageBikes';
import { SOCIAL_FEATURES } from '../data/communityFeed';

const SOCIAL_ICONS = { Camera, Heart, UserPlus, MessageSquare, Users, Megaphone, Search } as const;

export const GarageAndCommunity: React.FC = () => {
  const [selectedBikeId, setSelectedBikeId] = useState(GARAGE_BIKES[0].id);
  const activeIndex = Math.max(0, GARAGE_BIKES.findIndex(b => b.id === selectedBikeId));
  const activeBike = GARAGE_BIKES[activeIndex];
  const activeTitle = garageTitle(activeBike);

  return (
    <section id="digital-garage" className="py-24 relative bg-topo-pattern">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Metric Counters Banner */}
        <div className="mb-24">
          <div className="glass-card rounded-3xl p-8 sm:p-10 border border-light-border dark:border-dark-border shadow-2xl relative overflow-hidden">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-light-border dark:divide-dark-border">
              
              <div className="pt-4 md:pt-0">
                <div className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-brand-blue tracking-tight">
                  Lobby
                </div>
                <div className="text-xs uppercase font-bold text-light-muted dark:text-dark-muted mt-2 tracking-wider">
                  Check-in Window
                </div>
                <div className="text-[11px] text-light-subtle dark:text-zinc-400 mt-0.5">
                  Riders check in before rollout
                </div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-brand-crimson tracking-tight">
                  Live
                </div>
                <div className="text-xs uppercase font-bold text-light-muted dark:text-dark-muted mt-2 tracking-wider">
                  Convoy Map
                </div>
                <div className="text-[11px] text-light-subtle dark:text-zinc-400 mt-0.5">
                  See every rider on the route
                </div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-emerald-500 tracking-tight">
                  SOS
                </div>
                <div className="text-xs uppercase font-bold text-light-muted dark:text-dark-muted mt-2 tracking-wider">
                  Countdown Alert
                </div>
                <div className="text-[11px] text-light-subtle dark:text-zinc-400 mt-0.5">
                  Pushed to the whole convoy
                </div>
              </div>

              <div className="pt-4 md:pt-0">
                <div className="font-montserrat font-black text-3xl sm:text-4xl lg:text-5xl text-brand-amber tracking-tight">
                  Ride
                </div>
                <div className="text-xs uppercase font-bold text-light-muted dark:text-dark-muted mt-2 tracking-wider">
                  Summary
                </div>
                <div className="text-[11px] text-light-subtle dark:text-zinc-400 mt-0.5">
                  Distance, time and avg speed
                </div>
              </div>

            </div>
          </div>
        </div>

        {/* Section 1: Digital Garage (AddBike module) */}
        <div className="mb-24">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-crimson/10 text-brand-crimson text-xs font-bold uppercase tracking-wider mb-3">
              <Wrench className="w-3.5 h-3.5" />
              <span>Your Garage</span>
            </div>
            <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-light-text dark:text-dark-text mb-4">
              Digital Garage.{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-crimson to-brand-blue">
                Bikes & Safety Cars.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
              Add your bikes and cars to the garage on your profile, with a photo, model, number plate and nickname.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 max-w-5xl mx-auto items-start">

            {/* Profile "My Garage" list, as in the app */}
            <div className="lg:col-span-5 glass-card rounded-3xl p-5 border border-light-border dark:border-dark-border shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-montserrat font-bold text-base text-light-text dark:text-dark-text">My Garage</h3>
                <span className="text-xs font-bold text-brand-blue">+ Add Vehicle</span>
              </div>

              <div className="space-y-3">
                {GARAGE_BIKES.map((v, index) => {
                  const isSelected = v.id === activeBike.id;
                  return (
                    <button
                      key={v.id}
                      onClick={() => setSelectedBikeId(v.id)}
                      aria-label={`View ${garageTitle(v)}`}
                      className={`w-full flex items-center gap-3 p-2.5 rounded-2xl border text-left transition-all ${
                        isSelected
                          ? 'border-brand-blue bg-brand-blue/5 ring-1 ring-brand-blue'
                          : 'border-light-border dark:border-dark-border bg-light-surface dark:bg-dark-surface hover:border-slate-400'
                      }`}
                    >
                      <img src={v.image} alt={garageTitle(v)} className="w-16 h-12 rounded-xl object-cover shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-bold text-sm text-light-text dark:text-dark-text truncate">{garageTitle(v)}</div>
                        <div className="text-xs text-light-muted dark:text-dark-muted truncate">{garageMeta(v)}</div>
                        <span className="inline-block mt-1 px-2 py-0.5 rounded-full bg-brand-blue/10 text-brand-blue text-[10px] font-bold">
                          {garageTag(v, index)}
                        </span>
                      </div>
                      <ChevronRight className="w-4 h-4 text-light-muted dark:text-dark-muted shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Vehicle detail view, as in the app */}
            <div className="lg:col-span-7 glass-card rounded-3xl overflow-hidden border border-light-border dark:border-dark-border shadow-2xl">
              <div className="relative h-64 sm:h-72">
                <img src={activeBike.image} alt={activeTitle} className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-b from-black/45 via-transparent to-black/75" />
                <div className="absolute top-3 right-3 px-2.5 py-0.5 rounded-full bg-black/50 text-white text-[11px] font-bold">
                  {activeIndex + 1} / {GARAGE_BIKES.length}
                </div>
                <div className="absolute bottom-4 left-5 right-5 text-white">
                  <div className="text-[11px] font-bold tracking-widest opacity-80">
                    GARAGE · {activeBike.vehicleType === 'car' ? 'CAR' : 'BIKE'}
                  </div>
                  <h3 className="font-montserrat font-black text-2xl leading-tight">{activeTitle}</h3>
                  {activeBike.model !== activeTitle && (
                    <div className="text-sm opacity-90">{activeBike.model}</div>
                  )}
                </div>
              </div>

              <div className="p-5 sm:p-6 space-y-4">
                <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-brand-blue/10 text-brand-blue text-xs font-bold">
                  {activeBike.vehicleType === 'car' ? <Car className="w-3.5 h-3.5" /> : <Bike className="w-3.5 h-3.5" />}
                  {garageTag(activeBike, activeIndex)}
                </span>

                <div className="grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-2xl border border-light-border dark:border-dark-border">
                    <div className="text-[10px] uppercase font-bold text-light-muted dark:text-dark-muted">Model</div>
                    <div className="font-bold text-sm text-light-text dark:text-dark-text mt-0.5">{activeBike.model}</div>
                  </div>
                  {activeBike.plate && (
                    <div className="p-3 rounded-2xl border border-light-border dark:border-dark-border">
                      <div className="text-[10px] uppercase font-bold text-light-muted dark:text-dark-muted">Plate</div>
                      <div className="font-mono font-bold text-sm tracking-wider text-light-text dark:text-dark-text mt-0.5">{activeBike.plate}</div>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* How the garage works in the app */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-5xl mx-auto mt-8">
            {[
              { title: 'Add a bike or a car', text: 'Pick the vehicle type, search for the model and add a photo.' },
              { title: 'Plate & nickname', text: 'Add the number plate and a nickname if you like. Your first vehicle is your primary.' },
              { title: 'Use it on rides', text: 'Choose your bike when you create a trip, or offer your car as the safety vehicle.' },
            ].map((item) => (
              <div key={item.title} className="p-4 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-start gap-3">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <div>
                  <div className="font-bold text-sm text-light-text dark:text-dark-text">{item.title}</div>
                  <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">{item.text}</p>
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Section 2: Rider Community Feed & In-App Chat */}
        <div id="community-feed">
          
          <div className="text-center max-w-3xl mx-auto mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-purple/10 text-brand-purple text-xs font-bold uppercase tracking-wider mb-3">
              <Users className="w-3.5 h-3.5" />
              <span>Social & Community</span>
            </div>
            <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-light-text dark:text-dark-text mb-4">
              Feed, Chat &{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-crimson">
                Communities.
              </span>
            </h2>
            <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
              Everything that keeps your riding crew together between rides, built right into the app.
            </p>
          </div>

          {/* Social Features Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {SOCIAL_FEATURES.map((feature) => {
              const Icon = SOCIAL_ICONS[feature.icon];
              return (
                <div
                  key={feature.id}
                  className="glass-card rounded-3xl p-6 border border-light-border dark:border-dark-border shadow-lg flex flex-col gap-3"
                >
                  <div className="w-11 h-11 rounded-2xl bg-brand-purple/15 text-brand-purple flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h3 className="font-montserrat font-bold text-base text-light-text dark:text-dark-text">
                    {feature.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-light-muted dark:text-dark-muted leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
};
