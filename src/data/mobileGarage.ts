export interface MobileVehicle {
  id: string;
  name: string;
  model: string;
  plate?: string;
  type: 'Bike' | 'Car';
  primary?: boolean;
  image: string;
}

const photo = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=800&q=80`;

export const MOBILE_VEHICLES: MobileVehicle[] = [
  {
    id: 'mountain-goat',
    name: 'The Mountain Goat',
    model: 'Royal Enfield Himalayan 450',
    plate: 'KA 01 AB 1234',
    type: 'Bike',
    primary: true,
    image: photo('1568772585407-9361f9bf3a87'),
  },
  {
    id: 'duke',
    name: 'KTM 390 Duke',
    model: 'KTM 390 Duke',
    plate: 'KA 05 CD 5678',
    type: 'Bike',
    image: photo('1558981806-ec527fa84c39'),
  },
  {
    id: 'scrambler',
    name: 'Weekend Scrambler',
    model: 'Triumph Scrambler 400 X',
    type: 'Bike',
    image: photo('1609630875171-b1321377ee65'),
  },
  {
    id: 'safety-car',
    name: 'Safety Car',
    model: 'Safety vehicle',
    plate: 'KA 03 GH 3456',
    type: 'Car',
    image: photo('1533473359331-0135ef1b58bf'),
  },
];
