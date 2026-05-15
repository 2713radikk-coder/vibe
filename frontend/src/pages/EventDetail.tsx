import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Event } from '../types';
import { AppContext } from '../App';
import { api } from '../utils/api';
import { ArrowLeft, Calendar, MapPin, Users, Tag, Heart, Share2, Clock } from 'lucide-react';

export default function EventDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vibes } = useContext(AppContext);
  const [event, setEvent] = useState<Event | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);
  const [going, setGoing] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.events.get(id)
      .then(setEvent)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favoriteEvents') || '[]');
    const goingEvents = JSON.parse(localStorage.getItem('goingEvents') || '[]');
    setLiked(favorites.includes(id));
    setGoing(goingEvents.includes(id));
  }, [id]);

  const toggleLike = () => {
    const favorites = JSON.parse(localStorage.getItem('favoriteEvents') || '[]');
    const newFavorites = liked 
      ? favorites.filter((f: string) => f !== id)
      : [...favorites, id];
    localStorage.setItem('favoriteEvents', JSON.stringify(newFavorites));
    setLiked(!liked);
  };

  const toggleGoing = () => {
    const goingEvents = JSON.parse(localStorage.getItem('goingEvents') || '[]');
    const newGoing = going 
      ? goingEvents.filter((f: string) => f !== id)
      : [...goingEvents, id];
    localStorage.setItem('goingEvents', JSON.stringify(newGoing));
    setGoing(!going);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-vibe-productive border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!event) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500">Событие не найдено</p>
      </div>
    );
  }

  const getVibe = (vibeId: string) => vibes.find(v => v.id === vibeId);
  
  const startDate = new Date(event.startDate);
  const endDate = new Date(event.endDate);
  
  const dateStr = startDate.toLocaleDateString('ru-RU', { 
    weekday: 'long', day: 'numeric', month: 'long' 
  });
  const timeStr = `${startDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })} – ${endDate.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' })}`;

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="relative">
        <div className="aspect-[16/9] overflow-hidden">
          <img 
            src={event.photo || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800'} 
            alt={event.name}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
        </div>
        
        <button 
          onClick={() => navigate(-1)}
          className="absolute top-4 left-4 w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm flex items-center justify-center shadow-lg"
        >
          <ArrowLeft className="w-5 h-5" />
        </button>
        
        <div className="absolute top-4 right-4 flex gap-2">
          <button 
            onClick={toggleLike}
            className={`w-10 h-10 rounded-full backdrop-blur-sm flex items-center justify-center shadow-lg transition-colors ${
              liked ? 'bg-red-500 text-white' : 'bg-white/90 dark:bg-gray-800/90'
            }`}
          >
            <Heart className={`w-5 h-5 ${liked ? 'fill-current' : ''}`} />
          </button>
          <button className="w-10 h-10 rounded-full bg-white/90 dark:bg-gray-800/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
            <Share2 className="w-5 h-5" />
          </button>
        </div>
      </div>
      
      <div className="px-4 py-5 -mt-6 relative z-10 bg-white dark:bg-gray-900 rounded-t-3xl">
        <div className="flex flex-wrap gap-2 mb-3">
          {event.vibes.map(v => {
            const vibe = getVibe(v);
            return (
              <span 
                key={v}
                className="flex items-center gap-1 px-3 py-1 rounded-full text-sm font-medium text-white"
                style={{ background: vibe?.color }}
              >
                {vibe?.icon} {vibe?.name}
              </span>
            );
          })}
        </div>
        
        <h1 className="text-2xl font-bold dark:text-white">{event.name}</h1>
        
        <p className="text-sm text-gray-500 dark:text-gray-400 mt-1">Организатор: {event.organizer}</p>
        
        <div className="mt-4 space-y-3">
          <div className="flex items-center gap-3">
            <Calendar className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <div>
              <p className="font-medium dark:text-white">{dateStr}</p>
              <p className="text-sm text-gray-500 dark:text-gray-400">{timeStr}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <MapPin className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <span className="dark:text-white">{event.coordinates[0].toFixed(4)}, {event.coordinates[1].toFixed(4)}</span>
          </div>
          <div className="flex items-center gap-3">
            <Users className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <span className="dark:text-white">{event.going} пойдут</span>
          </div>
          <div className="flex items-center gap-3">
            <Clock className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <span className="dark:text-white">
              {event.ageLimit > 0 ? `${event.ageLimit}+` : 'Без ограничений'} · {event.price === 0 ? 'Бесплатно' : `${event.price} ₽`}
            </span>
          </div>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">{event.description}</p>
        
        <div className="mt-6">
          <h3 className="font-semibold mb-3 dark:text-white">Теги</h3>
          <div className="flex flex-wrap gap-2">
            {event.tags.map(tag => (
              <span key={tag} className="flex items-center gap-1 px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                <Tag className="w-3 h-3" /> #{tag}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-6 pb-8 flex gap-3">
          <button 
            onClick={toggleGoing}
            className={`flex-1 py-3.5 rounded-xl font-semibold transition-colors ${
              going 
                ? 'bg-green-500 text-white' 
                : 'bg-vibe-productive text-white hover:opacity-90'
            }`}
          >
            {going ? '✓ Вы идёте' : 'Пойду'}
          </button>
          <a 
            href={`https://www.openstreetmap.org/directions?from=&to=${event.coordinates[0]}%2C${event.coordinates[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-3.5 bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-white text-center rounded-xl font-semibold hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            Маршрут
          </a>
        </div>
      </div>
    </div>
  );
}
