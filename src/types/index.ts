export type Theme = 'light' | 'dark';

export interface RouteDestination {
  id: string;
  title: string;
  region: string;
  category: 'Mountain Passes' | 'Coastal Cruises' | 'Desert Trails' | 'Weekend Escapes';
  distanceKm: number;
  elevationGainM: number;
  twistinessScore: number; // 1 to 10
  surface: 'Smooth Asphalt' | 'Mixed Mountain Tarmac' | 'Twisty Switchbacks' | 'Gravel & Tar';
  durationHours: number;
  image: string;
  description: string;
  highlights: string[];
  recommendedBike: string;
  /** Start and end used for the "Open in Maps" button. */
  startPoint: string;
  endPoint: string;
}

/** Mirrors a garage vehicle in the app: type, model, optional nickname and number plate, and a photo. */
export interface GarageBike {
  id: string;
  vehicleType: 'bike' | 'car';
  model: string;
  nickName?: string;
  plate?: string;
  image: string;
}
