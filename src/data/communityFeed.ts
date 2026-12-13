// Feature descriptions for the marketing site. No rider names, profiles or personal data.

export type SocialFeatureIcon = 'Camera' | 'Heart' | 'UserPlus' | 'MessageSquare' | 'Users' | 'Megaphone' | 'Search';

export interface SocialFeature {
  id: string;
  icon: SocialFeatureIcon;
  title: string;
  description: string;
}

export const SOCIAL_FEATURES: SocialFeature[] = [
  {
    id: 'feed',
    icon: 'Camera',
    title: 'Ride Feed & Stories',
    description: 'Post photos from your rides and share stories with the riders who follow you.',
  },
  {
    id: 'engage',
    icon: 'Heart',
    title: 'Likes & Comments',
    description: 'React to posts and reply in threaded comments to keep the conversation going.',
  },
  {
    id: 'follow',
    icon: 'UserPlus',
    title: 'Follow Riders',
    description: 'Follow riders you meet on the road and get suggestions for people to ride with.',
  },
  {
    id: 'chat',
    icon: 'MessageSquare',
    title: 'Trip Group Chat',
    description: 'Every ride gets its own group chat, plus private messages with any rider.',
  },
  {
    id: 'communities',
    icon: 'Users',
    title: 'Riding Communities',
    description: 'Create or join clubs with roles, member invites and community-only rides.',
  },
  {
    id: 'announcements',
    icon: 'Megaphone',
    title: 'Announcements',
    description: 'Club admins can pin announcements so members never miss the next ride.',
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
