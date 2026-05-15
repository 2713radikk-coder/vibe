import { Router } from 'express';
import { v4 as uuidv4 } from 'uuid';

interface User {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  favorites: string[];
  going: string[];
}

const users: Map<string, User> = new Map();
const router = Router();

router.post('/register', (req, res) => {
  const { name, email } = req.body;
  
  if (!name || !email) {
    res.status(400).json({ error: 'Name and email required' });
    return;
  }
  
  const user: User = {
    id: uuidv4(),
    name,
    email,
    favorites: [],
    going: [],
  };
  
  users.set(user.id, user);
  res.json({ user: { ...user, token: user.id } });
});

router.post('/login', (req, res) => {
  const { email } = req.body;
  const user = Array.from(users.values()).find(u => u.email === email);
  
  if (!user) {
    res.status(401).json({ error: 'User not found' });
    return;
  }
  
  res.json({ user: { ...user, token: user.id } });
});

router.get('/me', (req, res) => {
  const token = req.headers.authorization?.replace('Bearer ', '');
  if (!token) {
    res.status(401).json({ error: 'Unauthorized' });
    return;
  }
  
  const user = users.get(token);
  if (!user) {
    res.status(401).json({ error: 'User not found' });
    return;
  }
  
  res.json(user);
});

export default router;
