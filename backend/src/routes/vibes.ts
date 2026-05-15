import { Router } from 'express';
import { vibes } from '../models/vibe';

const router = Router();

router.get('/', (req, res) => {
  res.json(vibes);
});

router.get('/:id', (req, res) => {
  const vibe = vibes.find(v => v.id === req.params.id);
  if (!vibe) {
    res.status(404).json({ error: 'Vibe not found' });
    return;
  }
  res.json(vibe);
});

export default router;
