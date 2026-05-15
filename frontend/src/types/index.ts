export interface Vibe {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export interface Place {
  id: string;
  name: string;
  address: string;
  coordinates: [number, number];
  vibes: string[];
  photos: string[];
  hours: string;
  priceLevel: 1 | 2 | 3 | 4;
  phone?: string;
  website?: string;
  features: string[];
  rating: number;
  reviewCount: number;
  description: string;
  city: string;
}

export interface Event {
  id: string;
  name: string;
  description: string;
  organizer: string;
  startDate: string;
  endDate: string;
  coordinates: [number, number];
  placeId?: string;
  vibes: string[];
  type: 'once' | 'regular' | 'festival';
  price: number | null;
  ageLimit: number;
  tags: string[];
  going: number;
  photo?: string;
  city: string;
}

export interface User {
  id: string;
  name: string;
  avatar?: string;
  favorites: string[];
  going: string[];
}
