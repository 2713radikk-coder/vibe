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
