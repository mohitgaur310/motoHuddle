// Feature descriptions for the marketing site. No rider names, profiles or personal data.

/** The three app screens shown in the Social & Community phone mockup. */
export type SocialScreenId = 'feed' | 'communities' | 'community';

export interface SocialScreen {
  id: SocialScreenId;
  label: string;
  title: string;
  description: string;
  points: string[];
}

export const SOCIAL_SCREENS: SocialScreen[] = [
  {
    id: 'feed',
    label: 'Feed',
    title: 'Ride feed & stories',
    description: 'Photos and stories from the riders you follow and the communities you are in, all in one feed.',
    points: [
      'Share up to five photos in a post, tagged with where you rode',
      'Post a story; the ring turns grey once you have seen it',
      'Like posts, comment and reply in threads',
      'Search for riders and follow the ones you meet on the road',
    ],
  },
  {
    id: 'communities',
    label: 'Communities',
    title: 'Find your riding crew',
    description: 'Keep your clubs in one row and discover new ones to join.',
    points: [
      'My Communities shows every club you own, run or have joined',
      'Create your own community in a few taps',
      'Explore communities by name and join with one tap',
    ],
  },
  {
    id: 'community',
    label: 'Community page',
    title: 'Everything your club needs',
    description: 'Each community has its own page for posts, rides, members and pinned announcements.',
    points: [
      'Admins pin announcements for ride updates, route changes and events',
      'Plan a ride for the community straight from its page',
      'Posts, Rides, Members and About tabs keep it organised',
      'Invite riders and make trusted members admins',
    ],
  },
];

export interface LobbyFeature {
  id: string;
  title: string;
  description: string;
}

export const LOBBY_FEATURES: LobbyFeature[] = [
  {
    id: 'checkin',
    title: 'Check-in before rollout',
    description: 'Riders check in at the meetup point so the host can see who is ready.',
  },
  {
    id: 'countdown',
    title: 'Lobby countdown',
    description: 'A join window counts down to rollout, and the host can extend it if someone is running late.',
  },
  {
    id: 'invites',
    title: 'Invites & join requests',
    description: 'Invite riders directly or approve requests to join, all from the ride screen.',
  },
  {
    id: 'start',
    title: 'Host starts the ride',
    description: 'When the group is ready, the host starts the ride and everyone gets a notification.',
  },
];
