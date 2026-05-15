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
