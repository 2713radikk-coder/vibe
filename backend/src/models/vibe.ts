export interface Vibe {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export const vibes: Vibe[] = [
  { id: 'cozy', name: 'Уютный', icon: '🧘', color: '#E8927C', description: 'Тихо, спокойно, тёпло' },
  { id: 'energetic', name: 'Энергичный', icon: '⚡', color: '#F4D03F', description: 'Шумно, движ, толпы' },
  { id: 'productive', name: 'Продуктивный', icon: '💻', color: '#85C1E9', description: 'Для работы и учёбы' },
  { id: 'nature', name: 'Природный', icon: '🌿', color: '#58D68D', description: 'Парки, зелень, свежий воздух' },
  { id: 'creative', name: 'Креативный', icon: '🎨', color: '#BB8FCE', description: 'Арт, творчество, необычно' },
  { id: 'romantic', name: 'Романтичный', icon: '🍷', color: '#F5B7B1', description: 'Для свиданий, атмосферно' },
  { id: 'fun', name: 'Весёлый', icon: '🎉', color: '#F8C471', description: 'Компания, развлечения' },
  { id: 'community', name: 'Комьюнити', icon: '🤝', color: '#AED6F1', description: 'Общение, нетворкинг' },
  { id: 'night', name: 'Ночной', icon: '🌙', color: '#85929E', description: 'После полуночи' },
  { id: 'smart', name: 'Умный', icon: '📚', color: '#76D7C4', description: 'Образовательно, познавательно' },
];
