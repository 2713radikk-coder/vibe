import { Router } from 'express';
import placesData from '../data/places.json';
import type { Place } from '../models/place';

const router = Router();
const places: Place[] = placesData as Place[];

router.get('/', (req, res) => {
  let result = [...places];
  
  const { city, vibe, search, lat, lng, radius } = req.query;
  
  if (city) {
    result = result.filter(p => p.city === city);
  }
  
  if (vibe) {
    const vibeIds = String(vibe).split(',');
    result = result.filter(p => vibeIds.some(v => p.vibes.includes(v)));
  }
  
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q) ||
      p.address.toLowerCase().includes(q)
    );
  }
  
  if (lat && lng && radius) {
    const latitude = parseFloat(String(lat));
    const longitude = parseFloat(String(lng));
    const r = parseFloat(String(radius));
    result = result.filter(p => {
      const d = Math.sqrt(
        Math.pow(p.coordinates[0] - latitude, 2) +
        Math.pow(p.coordinates[1] - longitude, 2)
      );
      return d <= r;
    });
  }
  
  res.json(result);
});

router.get('/:id', (req, res) => {
  const place = places.find(p => p.id === req.params.id);
  if (!place) {
    res.status(404).json({ error: 'Place not found' });
    return;
  }
  res.json(place);
});

export default router;
