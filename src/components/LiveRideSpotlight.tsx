import React, { useState } from 'react';
import { 
  Users, 
  Truck, 
  CheckCircle, 
  Radio, 
  AlertTriangle, 
  Activity, 
  RadioTower
} from 'lucide-react';
import { LOBBY_FEATURES } from '../data/communityFeed';

export const LiveRideSpotlight: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'lobby' | 'live'>('lobby');
  const [sosSimulated, setSosSimulated] = useState(false);

  const triggerSos = () => {
    setSosSimulated(true);
    setTimeout(() => {
      setSosSimulated(false);
    }, 4500);
  };

  return (
    <section id="live-ride" className="py-24 relative bg-light-surface/50 dark:bg-dark-bg/60 border-t border-b border-light-border dark:border-dark-border">
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-brand-crimson/10 text-brand-crimson text-xs font-bold uppercase tracking-wider mb-3">
            <Radio className="w-3.5 h-3.5 animate-pulse" />
            <span>Convoy & Safety</span>
          </div>
          <h2 className="font-montserrat font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-light-text dark:text-dark-text mb-4">
            Never Lose a Rider.{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-crimson to-brand-blue">
              Lobby to Live Ride.
            </span>
          </h2>
          <p className="text-base sm:text-lg text-light-muted dark:text-dark-muted">
            Group rides break apart at traffic signals and on ghat roads. MotoHuddle keeps the pack together with a check-in lobby before rollout, a live convoy map on the road, and a safety car the whole group can see.
          </p>
        </div>

        {/* Tab Switcher */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex p-1.5 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border shadow-sm">
            <button
              onClick={() => setActiveTab('lobby')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === 'lobby'
                  ? 'bg-brand-blue text-white shadow-md'
                  : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white'
              }`}
            >
              <Users className="w-4 h-4" />
              <span>Ride Lobby (Before Rollout)</span>
            </button>
            <button
              onClick={() => setActiveTab('live')}
              className={`flex items-center gap-2 px-6 py-2.5 rounded-xl font-montserrat font-bold text-xs uppercase tracking-wider transition-all ${
                activeTab === 'live'
                  ? 'bg-brand-crimson text-white shadow-md'
                  : 'text-light-muted dark:text-dark-muted hover:text-light-text dark:hover:text-white'
              }`}
            >
              <Activity className="w-4 h-4" />
              <span>Live Ride (On the Road)</span>
            </button>
          </div>
        </div>

        {/* Interactive Showcase Box */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Feature Column: Dynamic Card */}
          <div className="lg:col-span-8">
            <div className="glass-card rounded-3xl p-6 sm:p-8 border border-light-border dark:border-dark-border shadow-2xl relative overflow-hidden">
              
              {/* Simulated SOS Toast Alert */}
              {sosSimulated && (
                <div className="absolute top-4 left-4 right-4 z-50 p-4 rounded-2xl bg-red-600 text-white shadow-2xl flex items-center justify-between animate-in slide-in-from-top-6 duration-300">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-white/20 flex items-center justify-center shrink-0 animate-bounce">
                      <AlertTriangle className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <div className="font-montserrat font-black text-sm uppercase tracking-wide">
                        CONVOY SOS ALERT
                      </div>
                      <div className="text-xs text-red-100">
                        A rider sent an SOS at KM 44.8 • Their location is shared with the convoy and the safety car.
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-mono font-bold bg-black/30 px-2.5 py-1 rounded-lg">
                    LIVE
                  </span>
                </div>
              )}

              {/* TAB 1: HostRideLobby View */}
              {activeTab === 'lobby' ? (
                <div className="space-y-6">
                  
                  {/* Lobby Header Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-light-border dark:border-dark-border">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold text-xs">
                          LOBBY OPEN
                        </span>
                        <span className="font-mono text-xs text-light-muted dark:text-dark-muted font-bold">
                          PIN: #BK-7892
                        </span>
                      </div>
                      <h3 className="font-montserrat font-black text-2xl text-light-text dark:text-dark-text mt-1">
                        Nandi Hills Sunrise Ride
                      </h3>
                      <p className="text-xs text-light-muted dark:text-dark-muted">
                        Meet Point: Hebbal Flyover, Bengaluru • Rollout: 05:00 AM IST • 5 Confirmed
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className="px-3 py-1.5 rounded-xl bg-light-surface dark:bg-dark-surfaceAlt border border-light-border dark:border-dark-border text-xs font-semibold text-light-text dark:text-dark-text">
                        Pace: <strong className="text-brand-crimson">Steady Hairpins</strong>
                      </span>
                    </div>
                  </div>

                  {/* Pre-ride Checklist & Briefing */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-2xl bg-light-input dark:bg-dark-surfaceAlt border border-light-border dark:border-dark-border">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                        <CheckCircle className="w-4 h-4" />
                        <span>Lead Scout Assigned</span>
                      </div>
                      <p className="text-[11px] text-light-muted dark:text-dark-muted">
                        One rider goes ahead and calls out potholes and gravel.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-light-input dark:bg-dark-surfaceAlt border border-light-border dark:border-dark-border">
                      <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400 mb-1">
                        <CheckCircle className="w-4 h-4" />
                        <span>Sweeper Assigned</span>
                      </div>
                      <p className="text-[11px] text-light-muted dark:text-dark-muted">
                        One rider stays at the back so nobody gets left behind.
                      </p>
                    </div>

                    <div className="p-3.5 rounded-2xl bg-light-input dark:bg-dark-surfaceAlt border border-light-border dark:border-dark-border">
                      <div className="flex items-center gap-2 text-xs font-bold text-brand-blue mb-1">
                        <Truck className="w-4 h-4" />
                        <span>Safety Car Linked</span>
                      </div>
                      <p className="text-[11px] text-light-muted dark:text-dark-muted">
                        A support car follows the group with a first-aid kit and tools.
                      </p>
                    </div>
                  </div>

                  {/* Lobby features */}
                  <div>
                    <h4 className="font-montserrat font-bold text-sm text-light-text dark:text-dark-text uppercase tracking-wider mb-3">
                      What happens in the lobby
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {LOBBY_FEATURES.map((feature) => (
                        <div
                          key={feature.id}
                          className="p-4 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border flex items-start gap-3"
                        >
                          <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-bold text-sm text-light-text dark:text-dark-text">{feature.title}</div>
                            <p className="text-xs text-light-muted dark:text-dark-muted mt-0.5">{feature.description}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              ) : (
                /* TAB 2: RideLive View */
                <div className="space-y-6">
                  
                  {/* Telemetry Status Bar */}
                  <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-light-border dark:border-dark-border">
                    <div className="flex items-center gap-3">
                      <div className="w-3 h-3 rounded-full bg-emerald-500 animate-ping" />
                      <div>
                        <div className="font-montserrat font-black text-lg text-light-text dark:text-dark-text">
                          LIVE CONVOY
                        </div>
                        <div className="text-xs text-light-muted dark:text-dark-muted">
                          Nandi Hills climb • All 5 riders sharing live location
                        </div>
                      </div>
                    </div>

                    {/* SOS Trigger button simulation */}
                    <button
                      onClick={triggerSos}
                      className="px-4 py-2 rounded-xl bg-red-600 hover:bg-red-700 text-white font-montserrat font-bold text-xs uppercase tracking-wider flex items-center gap-2 shadow-lg hover:shadow-glow-crimson transition-all"
                    >
                      <AlertTriangle className="w-4 h-4" />
                      <span>Simulate Convoy SOS</span>
                    </button>
                  </div>

                  {/* Active Convoy Gap Monitor */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    
                    <div className="p-4 rounded-2xl bg-light-input dark:bg-dark-surface border border-light-border dark:border-dark-border">
                      <div className="text-xs text-light-muted dark:text-dark-muted font-bold uppercase mb-1">
                        Lead-to-Tail Span
                      </div>
                      <div className="font-montserrat font-black text-2xl text-brand-blue">
                        800 <span className="text-sm font-semibold text-light-muted dark:text-dark-muted">meters</span>
                      </div>
                      <div className="text-xs text-emerald-500 font-semibold mt-1">
                        Group is riding close together
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-light-input dark:bg-dark-surface border border-light-border dark:border-dark-border">
                      <div className="text-xs text-light-muted dark:text-dark-muted font-bold uppercase mb-1">
                        Escort Distance
                      </div>
                      <div className="font-montserrat font-black text-2xl text-emerald-500">
                        350 <span className="text-sm font-semibold text-light-muted dark:text-dark-muted">meters tailing</span>
                      </div>
                      <div className="text-xs text-light-muted dark:text-dark-muted font-medium mt-1">
                        Safety car is right behind the sweeper
                      </div>
                    </div>

                    <div className="p-4 rounded-2xl bg-light-input dark:bg-dark-surface border border-light-border dark:border-dark-border">
                      <div className="text-xs text-light-muted dark:text-dark-muted font-bold uppercase mb-1">
                        Riders on the Map
                      </div>
                      <div className="font-montserrat font-black text-2xl text-light-text dark:text-dark-text">
                        5 <span className="text-sm font-semibold text-light-muted dark:text-dark-muted">of 5</span>
                      </div>
                      <div className="text-xs text-brand-amber font-semibold mt-1">
                        Everyone checked in and sharing location
                      </div>
                    </div>

                  </div>

                  {/* Live Formation Visualization */}
                  <div className="p-5 rounded-2xl bg-light-surface dark:bg-dark-surface border border-light-border dark:border-dark-border">
                    <div className="font-montserrat font-bold text-xs uppercase tracking-wider text-light-muted dark:text-dark-muted mb-4">
                      Convoy Staggered Formation & Spacing
                    </div>

                    <div className="relative py-4 flex items-center justify-between">
                      {/* Trail Line */}
                      <div className="absolute left-6 right-6 top-1/2 -translate-y-1/2 h-1 bg-gradient-to-r from-emerald-500 via-brand-blue to-amber-500 rounded" />
                      
                      {[
                        { id: 'scout', label: 'Scout', color: '#EBC307' },
                        { id: 'lead', label: 'Lead', color: '#4B70F5' },
                        { id: 'you', label: 'You', color: '#F0535C' },
                        { id: 'sweeper', label: 'Sweeper', color: '#DB1FFF' },
                        { id: 'car', label: 'Safety Car', color: '#10B981' },
                      ].map((r) => (
                        <div key={r.id} className="relative z-10 flex flex-col items-center">
                          <div
                            className="w-10 h-10 rounded-full border-2 border-white dark:border-dark-bg shadow-md flex items-center justify-center"
                            style={{ backgroundColor: r.color }}
                          >
                            {r.id === 'car' ? <Truck className="w-4 h-4 text-white" /> : <Users className="w-4 h-4 text-white" />}
                          </div>
                          <span className="font-bold text-[11px] text-light-text dark:text-dark-text mt-1.5 whitespace-nowrap">
                            {r.label}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                </div>
              )}

            </div>
          </div>

          {/* Right Column: Support Vehicle Tagging Deep Dive */}
          <div id="safety-escort" className="lg:col-span-4 flex flex-col gap-6">
            
            {/* Escort Highlight Card */}
            <div className="glass-card rounded-3xl p-6 border border-emerald-500/30 bg-gradient-to-br from-emerald-950/20 via-transparent to-transparent shadow-xl relative overflow-hidden">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-4">
                <Truck className="w-6 h-6" />
              </div>

              <div className="inline-block px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-400 text-[10px] font-black uppercase tracking-wider mb-2">
                Safety Car
              </div>

              <h3 className="font-montserrat font-black text-xl text-light-text dark:text-dark-text mb-2">
                Add a Safety Vehicle
              </h3>

              <p className="text-xs text-light-muted dark:text-dark-muted leading-relaxed mb-4">
                Mark that a ride needs a safety vehicle and add a car or support van to the convoy, so every rider can see where it is.
              </p>

              <div className="space-y-3 pt-3 border-t border-light-border dark:border-dark-border">
                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-light-text dark:text-dark-text">Riders Can Offer Their Car</h5>
                    <p className="text-[11px] text-light-muted dark:text-dark-muted">Anyone on the ride can offer a car from their garage. The host confirms it.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-light-text dark:text-dark-text">Bikes and Cars in One Garage</h5>
                    <p className="text-[11px] text-light-muted dark:text-dark-muted">Keep cars next to your bikes, ready to tag on any ride.</p>
                  </div>
                </div>

                <div className="flex items-start gap-2.5">
                  <div className="w-5 h-5 rounded-full bg-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3 h-3 text-emerald-500" />
                  </div>
                  <div>
                    <h5 className="font-bold text-xs text-light-text dark:text-dark-text">SOS Location Shared</h5>
                    <p className="text-[11px] text-light-muted dark:text-dark-muted">An SOS shows the rider's location to the whole convoy, including the safety car.</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Arrival alerts card */}
            <div className="glass-card rounded-3xl p-6 border border-light-border dark:border-dark-border shadow-xl">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl bg-brand-blue/15 text-brand-blue flex items-center justify-center">
                  <RadioTower className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-montserrat font-bold text-sm text-light-text dark:text-dark-text">
                    Arrival Alerts
                  </h4>
                  <div className="text-[11px] text-light-muted dark:text-dark-muted">
                    Know when the group has arrived.
                  </div>
                </div>
              </div>

              <p className="text-xs text-light-muted dark:text-dark-muted leading-relaxed">
                When riders reach the destination, MotoHuddle notifies the convoy. The host can then explore more stops, head back home together, or end the ride and see the summary.
              </p>
            </div>

          </div>

        </div>

      </div>

    </section>
  );
};
