import { Router } from 'express';
import eventsData from '../data/events.json';
import type { Event } from '../models/event';

const router = Router();
const events: Event[] = eventsData as Event[];

router.get('/', (req, res) => {
  let result = [...events];
  
  const { city, vibe, search, date, period } = req.query;
  
  if (city) {
    result = result.filter(e => e.city === city);
  }
  
  if (vibe) {
    const vibeIds = String(vibe).split(',');
    result = result.filter(e => vibeIds.some(v => e.vibes.includes(v)));
  }
  
  if (search) {
    const q = String(search).toLowerCase();
    result = result.filter(e => 
      e.name.toLowerCase().includes(q) ||
      e.description.toLowerCase().includes(q) ||
      e.tags.some(t => t.toLowerCase().includes(q))
    );
  }
  
  if (period) {
    const now = new Date();
    const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    
    switch (period) {
      case 'today': {
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        result = result.filter(e => {
          const start = new Date(e.startDate);
          return start >= today && start < tomorrow;
        });
        break;
      }
      case 'tomorrow': {
        const tomorrow = new Date(today);
        tomorrow.setDate(tomorrow.getDate() + 1);
        const afterTomorrow = new Date(today);
        afterTomorrow.setDate(afterTomorrow.getDate() + 2);
        result = result.filter(e => {
          const start = new Date(e.startDate);
          return start >= tomorrow && start < afterTomorrow;
        });
        break;
      }
      case 'weekend': {
        const day = today.getDay();
        const daysUntilSat = day === 0 ? 6 : 6 - day;
        const saturday = new Date(today);
        saturday.setDate(saturday.getDate() + daysUntilSat);
        const monday = new Date(saturday);
        monday.setDate(monday.getDate() + 2);
        result = result.filter(e => {
          const start = new Date(e.startDate);
          return start >= saturday && start < monday;
        });
        break;
      }
      case 'week': {
        const nextWeek = new Date(today);
        nextWeek.setDate(nextWeek.getDate() + 7);
        result = result.filter(e => {
          const start = new Date(e.startDate);
          return start >= today && start < nextWeek;
        });
        break;
      }
    }
  }
  
  if (date) {
    const targetDate = new Date(String(date));
    const nextDay = new Date(targetDate);
    nextDay.setDate(nextDay.getDate() + 1);
    result = result.filter(e => {
      const start = new Date(e.startDate);
      return start >= targetDate && start < nextDay;
    });
  }
  
  result.sort((a, b) => new Date(a.startDate).getTime() - new Date(b.startDate).getTime());
  
  res.json(result);
});

router.get('/:id', (req, res) => {
  const event = events.find(e => e.id === req.params.id);
  if (!event) {
    res.status(404).json({ error: 'Event not found' });
    return;
  }
  res.json(event);
});

export default router;
