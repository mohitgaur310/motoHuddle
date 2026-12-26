import type { GarageBike } from '../types';

// Demo garage. Same fields the app stores for a vehicle: type, model, nickname, number plate, photo.
export const GARAGE_BIKES: GarageBike[] = [
  {
    id: 'bike-himalayan',
    vehicleType: 'bike',
    model: 'Royal Enfield Himalayan 450',
    nickName: 'The Mountain Goat',
    plate: 'KA 01 AB 1234',
    image: 'https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bike-ktm-390',
    vehicleType: 'bike',
    model: 'KTM 390 Duke',
    plate: 'KA 05 CD 5678',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'bike-scrambler-400',
    vehicleType: 'bike',
    model: 'Triumph Scrambler 400 X',
    nickName: 'Weekend Scrambler',
    image: 'https://images.unsplash.com/photo-1609630875171-b1321377ee65?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'car-scorpio-n',
    vehicleType: 'car',
    model: 'Mahindra Scorpio-N',
    nickName: 'Safety Car',
    plate: 'KA 03 GH 3456',
    image: 'https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=800&q=80',
  },
];

/** Same display rules as the app's profile garage. */
export const garageTitle = (v: GarageBike) => v.nickName?.trim() || v.model;
export const garageMeta = (v: GarageBike) => v.plate?.trim() || v.model;
export const garageTag = (v: GarageBike, index: number) => {
  const type = v.vehicleType === 'car' ? 'Car' : 'Bike';
  return index === 0 ? `Primary · ${type}` : type;
};
