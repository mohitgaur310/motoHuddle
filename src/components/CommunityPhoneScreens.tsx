import React from 'react';
import {
  Search,
  Plus,
  Heart,
  MessageCircle,
  Send,
  MoreVertical,
  MapPin,
  BadgeCheck,
  Check,
  Share2,
  Megaphone,
  Bookmark,
  Users,
} from 'lucide-react';
import type { SocialScreenId } from '../data/communityFeed';

// ---------------------------------------------------------------------------
// Phone screens for the Social & Community section. Layouts mirror the app's
// Feed (screens/Feed + FeedPostCard), Communities (screens/Communities) and
// Community page (screens/Communities/CommunityDetail) in its dark theme.
// Riders are numbered only; communities are made-up examples.
// ---------------------------------------------------------------------------

const APP = {
  bg: '#111315',
  input: '#202020',
  box: '#2C2C2C',
  text: '#FFFFFF',
  grey: '#A4A4A4',
  border: 'rgba(255,255,255,0.10)',
  blue: '#4B70F5',
  blueTint: 'rgba(75,112,245,0.13)',
  like: '#FF4458',
  storySeen: '#555555',
};

const photo = (id: string) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=600&q=70`;

const IMAGES = {
  ridge: photo('photo-1506744038136-46273834b3fb'),
  peaks: photo('photo-1519681393784-d120267933ba'),
  rider: photo('photo-1558981403-c5f9899a28bc'),
  coast: photo('photo-1533105079780-92b9be482077'),
  forest: photo('photo-1542282088-72c9c27ed0cd'),
};

// ---------- shared bits ----------

/** Numbered rider avatar, as used across the site's app mockups. */
const RiderAvatar: React.FC<{ label: string; size?: number }> = ({ label, size = 30 }) => (
  <span
    className="shrink-0 rounded-full flex items-center justify-center font-bold"
    style={{ width: size, height: size, fontSize: size * 0.38, backgroundColor: APP.blueTint, color: APP.blue }}
  >
    {label}
  </span>
);

const Thumb: React.FC<{ src: string; size: number; radius: number }> = ({ src, size, radius }) => (
  <img
    src={src}
    alt=""
    loading="lazy"
    className="shrink-0 object-cover"
    style={{ width: size, height: size, borderRadius: radius, backgroundColor: APP.input }}
  />
);

const SearchBar: React.FC<{ placeholder: string }> = ({ placeholder }) => (
  <div
    className="mx-3 flex items-center gap-2 h-9 px-3 rounded-xl"
    style={{ backgroundColor: APP.input, border: `1px solid ${APP.border}` }}
  >
    <Search className="w-3.5 h-3.5" style={{ color: APP.grey }} />
    <span className="text-[11px]" style={{ color: APP.grey }}>{placeholder}</span>
  </div>
);

const SectionLabel: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="px-3 mb-2 text-[9px] font-bold uppercase tracking-[0.08em]" style={{ color: APP.grey }}>
    {children}
  </div>
);

/**
 * Story ring split into one arc per story, like the app's StoryAvatar.
 * Unseen stories use the rider's colour; seen ones turn grey.
 */
const StoryRing: React.FC<{ size: number; count: number; color: string; seen?: boolean; children: React.ReactNode }> = ({
  size,
  count,
  color,
  seen,
  children,
}) => {
  const stroke = 2.5;
  const r = (size - stroke) / 2;
  const circumference = 2 * Math.PI * r;
  const gap = count > 1 ? 5 : 0;
  const dash = count > 0 ? circumference / count - gap : 0;
  return (
    <span className="relative block" style={{ width: size, height: size }}>
      {count > 0 && (
        <svg className="absolute inset-0 -rotate-90" width={size} height={size} aria-hidden="true">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={r}
            fill="none"
            stroke={seen ? APP.storySeen : color}
            strokeWidth={stroke}
            strokeDasharray={count > 1 ? `${dash} ${gap}` : undefined}
            strokeLinecap="round"
          />
        </svg>
      )}
      <span className="absolute rounded-full overflow-hidden flex items-center justify-center" style={{ inset: 5 }}>
        {children}
      </span>
    </span>
  );
};

// ---------- 1. Feed ----------

const STORIES = [
  { label: 'Rider 2', color: '#F59E0B', count: 3 },
  { label: 'Rider 3', color: '#22C55E', count: 1 },
  { label: 'Rider 4', color: '#EC4899', count: 2 },
  { label: 'Rider 5', color: '#8B5CF6', count: 1, seen: true },
];

const FeedScreen: React.FC = () => (
  <div className="relative h-full">
    <div className="pt-1 pb-2">
      <SearchBar placeholder="Search" />
    </div>

    {/* Stories */}
    <div className="flex gap-2.5 px-3 pb-2.5 overflow-hidden" style={{ borderBottom: `1px solid ${APP.border}` }}>
      <div className="w-[54px] shrink-0 flex flex-col items-center">
        <span className="relative">
          <StoryRing size={50} count={0} color={APP.blue}>
            <span className="w-full h-full flex items-center justify-center" style={{ backgroundColor: APP.box }}>
              <Users className="w-4 h-4" style={{ color: APP.grey }} />
            </span>
          </StoryRing>
          <span
            className="absolute -right-0.5 -bottom-0.5 w-[18px] h-[18px] rounded-full flex items-center justify-center border-2"
            style={{ backgroundColor: APP.blue, borderColor: APP.bg }}
          >
            <Plus className="w-2.5 h-2.5 text-white" strokeWidth={3} />
          </span>
        </span>
        <span className="mt-1 text-[9px]" style={{ color: APP.text }}>My status</span>
      </div>
      {STORIES.map(s => (
        <div key={s.label} className="w-[54px] shrink-0 flex flex-col items-center">
          <StoryRing size={50} count={s.count} color={s.color} seen={s.seen}>
            <span className="w-full h-full flex items-center justify-center text-[11px] font-bold" style={{ backgroundColor: APP.box, color: APP.text }}>
              {s.label.replace('Rider ', '')}
            </span>
          </StoryRing>
          <span className="mt-1 text-[9px] truncate max-w-full" style={{ color: APP.text }}>{s.label}</span>
        </div>
      ))}
    </div>

    {/* Community post */}
    <div className="pt-2.5">
      <div className="px-3 flex items-center gap-2">
        <Thumb src={IMAGES.ridge} size={32} radius={16} />
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-1">
            <span className="text-[12px] font-semibold truncate" style={{ color: APP.text }}>Sunrise Riders Club</span>
            <BadgeCheck className="w-3.5 h-3.5 shrink-0" style={{ color: APP.blue }} />
          </div>
          <div className="flex items-center gap-0.5 text-[9px] truncate" style={{ color: APP.grey }}>
            <MapPin className="w-2.5 h-2.5 shrink-0" />
            <span className="truncate">Nandi Hills</span>
            <span> · </span>
            <span className="font-semibold" style={{ color: APP.blue }}>by Rider 3</span>
            <span> · 2h</span>
          </div>
        </div>
        <MoreVertical className="w-3.5 h-3.5" style={{ color: APP.grey }} />
      </div>
      <p className="px-3 pt-2 pb-2 text-[11px] leading-[16px]" style={{ color: APP.text }}>
        Sunday sunrise run done. 18 riders, one puncture, zero stragglers.{' '}
        <span className="font-semibold" style={{ color: APP.grey }}>more</span>
      </p>
      <div className="relative">
        <img src={IMAGES.rider} alt="" loading="lazy" className="w-full aspect-[4/3] object-cover" />
        <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded-xl text-[9px] font-semibold text-white" style={{ backgroundColor: 'rgba(0,0,0,0.6)' }}>
          1/3
        </span>
        <span className="absolute bottom-2 left-1/2 -translate-x-1/2 flex gap-1">
          {[0, 1, 2].map(i => (
            <span key={i} className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: i === 0 ? '#fff' : 'rgba(255,255,255,0.45)' }} />
          ))}
        </span>
      </div>
      <div className="px-3 pt-2 flex items-center gap-5 text-[11px]" style={{ color: APP.grey }}>
        <span className="flex items-center gap-1" style={{ color: APP.like }}>
          <Heart className="w-4 h-4" fill="currentColor" /> 128
        </span>
        <span className="flex items-center gap-1"><MessageCircle className="w-4 h-4" /> 24</span>
        <span className="flex items-center gap-1"><Send className="w-4 h-4" /> 6</span>
      </div>
      <p className="px-3 pt-1.5 text-[10px]" style={{ color: APP.text }}>
        <span className="font-semibold">Rider 4</span> Best ride of the month. Same time next week?
      </p>
    </div>

    {/* Next post, cut off by the screen */}
    <div className="px-3 pt-3 flex items-center gap-2">
      <RiderAvatar label="5" size={32} />
      <div>
        <div className="text-[12px] font-semibold" style={{ color: APP.text }}>Rider 5</div>
        <div className="text-[9px]" style={{ color: APP.grey }}>Coorg · 5h</div>
      </div>
    </div>

    {/* New post button */}
    <span
      className="absolute right-3 bottom-4 w-11 h-11 rounded-full flex items-center justify-center shadow-lg"
      style={{ backgroundColor: APP.blue }}
    >
      <Plus className="w-6 h-6 text-white" />
    </span>
  </div>
);

// ---------- 2. Communities ----------

const MY_COMMUNITIES = [
  { name: 'Sunrise Riders Club', members: '1.2k members', image: IMAGES.ridge, badge: 'Owned', action: 'Manage' },
  { name: 'Ghat Road Tourers', members: '342 members', image: IMAGES.peaks, badge: 'Joined', action: 'View Group' },
];

const EXPLORE = [
  { name: 'Coastal Highway Crew', members: '2.4k members', desc: 'Weekend rides along the west coast, all bikes welcome.', image: IMAGES.coast },
  { name: 'Trail & Dirt Collective', members: '860 members', desc: 'Off-road trails and forest tracks for dual-sport bikes.', image: IMAGES.forest },
  { name: 'Night Owl Riders', members: '515 members', desc: 'Late-evening city loops and highway cruises.', image: IMAGES.peaks },
];

const Badge: React.FC<{ label: string }> = ({ label }) => {
  const owned = label !== 'Joined';
  return (
    <span
      className="self-start px-2 py-0.5 rounded-md text-[9px] font-bold"
      style={owned ? { backgroundColor: '#DBEAFE', color: '#1D4ED8' } : { backgroundColor: '#EDE9FE', color: '#7C3AED' }}
    >
      {label}
    </span>
  );
};

const OutlineButton: React.FC<{ children: React.ReactNode; className?: string }> = ({ children, className = '' }) => (
  <span
    className={`self-start px-2.5 py-1 rounded-lg text-[10px] font-bold ${className}`}
    style={{ border: `1.5px solid ${APP.blue}`, color: APP.blue }}
  >
    {children}
  </span>
);

const CommunitiesScreen: React.FC = () => (
  <div className="h-full">
    <div className="pt-1 pb-3">
      <SearchBar placeholder="Search by name" />
    </div>

    <SectionLabel>My Communities</SectionLabel>
    <div className="flex gap-2.5 px-3 pb-4 overflow-hidden">
      <div
        className="w-[124px] min-h-[150px] shrink-0 rounded-2xl p-3 flex flex-col justify-between"
        style={{ backgroundColor: APP.input, border: `1.5px dashed ${APP.border}` }}
      >
        <span className="text-[13px] font-bold leading-[18px]" style={{ color: APP.text }}>Create your own community</span>
        <span className="self-start px-3.5 py-1.5 rounded-lg text-[11px] font-bold text-white" style={{ backgroundColor: APP.blue }}>
          Create
        </span>
      </div>
      {MY_COMMUNITIES.map(c => (
        <div
          key={c.name}
          className="w-[124px] min-h-[150px] shrink-0 rounded-2xl p-2.5 flex flex-col"
          style={{ backgroundColor: APP.box, border: `1px solid ${APP.border}` }}
        >
          <Badge label={c.badge} />
          <span className="mt-2"><Thumb src={c.image} size={36} radius={8} /></span>
          <span className="mt-1.5 text-[12px] font-bold truncate" style={{ color: APP.text }}>{c.name}</span>
          <span className="text-[9px] mb-2" style={{ color: APP.grey }}>{c.members}</span>
          <OutlineButton className="mt-auto">{c.action}</OutlineButton>
        </div>
      ))}
    </div>

    <SectionLabel>Explore Communities</SectionLabel>
    <div className="px-3 flex flex-col gap-2.5">
      {EXPLORE.map(c => (
        <div
          key={c.name}
          className="flex items-center gap-2.5 p-2.5 rounded-2xl"
          style={{ backgroundColor: APP.box, border: `1px solid ${APP.border}` }}
        >
          <Thumb src={c.image} size={46} radius={10} />
          <div className="flex-1 min-w-0">
            <div className="text-[12px] font-bold truncate" style={{ color: APP.text }}>{c.name}</div>
            <div className="text-[9px]" style={{ color: APP.grey }}>{c.members}</div>
            <div className="text-[9px] leading-[13px] mt-0.5 line-clamp-2" style={{ color: APP.grey }}>{c.desc}</div>
          </div>
          <OutlineButton className="!self-center">Join</OutlineButton>
        </div>
      ))}
    </div>
  </div>
);

// ---------- 3. Community page ----------

const ANNOUNCEMENTS = [
  { type: 'Ride Update', pinned: true, title: 'Sunday sunrise run: 5:30 AM', body: 'Meet at the usual fuel stop. Rollout at 5:45 sharp, breakfast at the top.' },
  { type: 'Route Update', pinned: false, title: 'Ghat road closed this week', body: 'We will take the highway detour. Updated route is in the ride.' },
];

const CommunityScreen: React.FC = () => (
  <div className="h-full">
    {/* Cover */}
    <div className="relative h-[110px] shrink-0">
      <img src={IMAGES.ridge} alt="" loading="lazy" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-gradient-to-b from-black/30 to-transparent" />
    </div>

    {/* Picture + actions */}
    <div className="px-3 -mt-8 flex items-end justify-between">
      <span className="relative">
        <span className="block w-16 h-16 rounded-full overflow-hidden border-[3px]" style={{ borderColor: APP.bg, backgroundColor: APP.input }}>
          <img src={IMAGES.peaks} alt="" loading="lazy" className="w-full h-full object-cover" />
        </span>
        <span
          className="absolute right-0 bottom-0 w-[18px] h-[18px] rounded-full flex items-center justify-center border-2"
          style={{ backgroundColor: APP.blue, borderColor: APP.bg }}
        >
          <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />
        </span>
      </span>
      <div className="flex items-center gap-1.5 pb-1">
        <span className="flex items-center gap-1 px-3 py-1.5 rounded-xl text-[11px] font-bold text-white" style={{ backgroundColor: APP.blue }}>
          <Check className="w-3 h-3" strokeWidth={3} /> Joined
        </span>
        <span
          className="w-8 h-8 rounded-xl flex items-center justify-center"
          style={{ backgroundColor: APP.input, border: `1px solid ${APP.border}` }}
        >
          <Share2 className="w-3.5 h-3.5" style={{ color: APP.text }} />
        </span>
      </div>
    </div>

    {/* Name, meta, description, terrain */}
    <div className="px-3 pt-2">
      <div className="text-[17px] font-bold" style={{ color: APP.text }}>Sunrise Riders Club</div>
      <div className="flex items-center gap-2 text-[10px] mt-0.5" style={{ color: APP.grey }}>
        <span>1.2k members</span>
        <span className="flex items-center gap-0.5"><MapPin className="w-3 h-3" /> Bengaluru, Karnataka</span>
      </div>
      <p className="text-[10px] leading-[15px] mt-1.5" style={{ color: APP.grey }}>
        Early-morning group rides to the hills around the city, every weekend.{' '}
        <span className="font-semibold" style={{ color: APP.blue }}>See More</span>
      </p>
      <div className="flex gap-1.5 mt-2">
        {['Mountains', 'Highways'].map(t => (
          <span
            key={t}
            className="px-2.5 py-0.5 rounded-full text-[10px] font-semibold"
            style={{ backgroundColor: `${APP.blue}22`, border: `1px solid ${APP.blue}55`, color: APP.blue }}
          >
            {t}
          </span>
        ))}
      </div>
    </div>

    {/* Announcements */}
    <div className="px-3 pt-3 pb-2 flex items-center gap-1.5 text-[11px] font-semibold" style={{ color: APP.grey }}>
      <Megaphone className="w-3.5 h-3.5" /> Announcements
    </div>
    <div className="flex gap-2 px-3 overflow-hidden">
      {ANNOUNCEMENTS.map(a => (
        <div
          key={a.title}
          className="w-[196px] shrink-0 p-2.5 rounded-2xl flex flex-col gap-1"
          style={{ backgroundColor: APP.box, border: `1px solid ${APP.border}` }}
        >
          <div className="flex items-center justify-between">
            <span className="px-1.5 py-0.5 rounded text-[9px] font-semibold" style={{ backgroundColor: `${APP.blue}22`, color: APP.blue }}>
              {a.type}
            </span>
            {a.pinned && (
              <span className="flex items-center gap-0.5 px-1.5 py-0.5 rounded text-[9px] font-semibold" style={{ backgroundColor: 'rgba(245,158,11,0.18)', color: '#F59E0B' }}>
                <Bookmark className="w-2.5 h-2.5" fill="currentColor" /> Pinned
              </span>
            )}
          </div>
          <div className="text-[11px] font-bold truncate" style={{ color: APP.text }}>{a.title}</div>
          <div className="text-[9px] leading-[13px] line-clamp-2" style={{ color: APP.text }}>{a.body}</div>
        </div>
      ))}
    </div>

    {/* Tabs */}
    <div className="mt-3 px-3 flex" style={{ borderBottom: `1px solid ${APP.border}` }}>
      {['Posts', 'Rides', 'Members', 'About'].map((t, i) => (
        <span
          key={t}
          className="flex-1 text-center pb-2 text-[11px] font-semibold"
          style={i === 0 ? { color: APP.blue, borderBottom: `2px solid ${APP.blue}` } : { color: APP.grey }}
        >
          {t}
        </span>
      ))}
    </div>

    {/* First community post, cut off by the screen */}
    <div className="px-3 pt-2.5 flex items-center gap-2">
      <Thumb src={IMAGES.ridge} size={30} radius={15} />
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-1">
          <span className="text-[11px] font-semibold" style={{ color: APP.text }}>Sunrise Riders Club</span>
          <BadgeCheck className="w-3 h-3" style={{ color: APP.blue }} />
        </div>
        <div className="text-[9px]" style={{ color: APP.grey }}>
          <span className="font-semibold" style={{ color: APP.blue }}>by Rider 3</span> · 2h
        </div>
      </div>
    </div>
    <img src={IMAGES.rider} alt="" loading="lazy" className="mt-2 w-full h-32 object-cover" />
  </div>
);

/** All three screens are stacked and cross-fade, like the ride mockup. */
export const CommunityPhoneScreen: React.FC<{ screen: SocialScreenId; active: boolean }> = ({ screen, active }) => (
  <div
    className={`absolute inset-0 overflow-hidden transition-all duration-500 ${
      active ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2 pointer-events-none'
    }`}
    style={{ backgroundColor: APP.bg }}
    aria-hidden={!active}
  >
    {screen === 'feed' && <FeedScreen />}
    {screen === 'communities' && <CommunitiesScreen />}
    {screen === 'community' && <CommunityScreen />}
  </div>
);
