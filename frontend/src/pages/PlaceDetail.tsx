import { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import type { Place } from '../types';
import { AppContext } from '../App';
import { api } from '../utils/api';
import { ArrowLeft, Star, MapPin, Clock, Phone, Globe, Heart, Share2 } from 'lucide-react';

export default function PlaceDetail() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { vibes } = useContext(AppContext);
  const [place, setPlace] = useState<Place | null>(null);
  const [loading, setLoading] = useState(true);
  const [liked, setLiked] = useState(false);

  useEffect(() => {
    if (!id) return;
    api.places.get(id)
      .then(setPlace)
      .catch(console.error)
      .finally(() => setLoading(false));
  }, [id]);

  useEffect(() => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setLiked(favorites.includes(id));
  }, [id]);

  const toggleLike = () => {
    const favorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    const newFavorites = liked 
      ? favorites.filter((f: string) => f !== id)
      : [...favorites, id];
    localStorage.setItem('favorites', JSON.stringify(newFavorites));
    setLiked(!liked);
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center">
        <div className="w-8 h-8 border-4 border-vibe-productive border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!place) {
    return (
      <div className="h-screen flex items-center justify-center">
        <p className="text-gray-500">Место не найдено</p>
      </div>
    );
  }

  const getVibe = (vibeId: string) => vibes.find(v => v.id === vibeId);
  const getPrice = (level: number) => '₽'.repeat(level);

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900">
      <div className="relative">
        <div className="aspect-[4/3] overflow-hidden">
          <img 
            src={place.photos[0]} 
            alt={place.name}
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
          {place.vibes.map(v => {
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
        
        <h1 className="text-2xl font-bold dark:text-white">{place.name}</h1>
        
        <div className="flex items-center gap-4 mt-3">
          <div className="flex items-center gap-1">
            <Star className="w-5 h-5 text-yellow-400 fill-yellow-400" />
            <span className="font-semibold dark:text-white">{place.rating}</span>
            <span className="text-gray-500 text-sm">({place.reviewCount})</span>
          </div>
          <span className="text-vibe-cozy font-medium">{getPrice(place.priceLevel)}</span>
        </div>
        
        <p className="text-gray-600 dark:text-gray-300 mt-4 leading-relaxed">{place.description}</p>
        
        <div className="mt-6 space-y-3">
          <div className="flex items-center gap-3 text-sm">
            <MapPin className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <span className="dark:text-white">{place.address}</span>
          </div>
          <div className="flex items-center gap-3 text-sm">
            <Clock className="w-5 h-5 text-vibe-productive flex-shrink-0" />
            <span className="dark:text-white">{place.hours}</span>
          </div>
          {place.phone && (
            <div className="flex items-center gap-3 text-sm">
              <Phone className="w-5 h-5 text-vibe-productive flex-shrink-0" />
              <a href={`tel:${place.phone}`} className="text-vibe-productive">{place.phone}</a>
            </div>
          )}
          {place.website && (
            <div className="flex items-center gap-3 text-sm">
              <Globe className="w-5 h-5 text-vibe-productive flex-shrink-0" />
              <a href={place.website} target="_blank" rel="noopener noreferrer" className="text-vibe-productive truncate">
                {place.website.replace(/^https?:\/\//, '')}
              </a>
            </div>
          )}
        </div>
        
        <div className="mt-6">
          <h3 className="font-semibold mb-3 dark:text-white">Особенности</h3>
          <div className="flex flex-wrap gap-2">
            {place.features.map(f => (
              <span key={f} className="px-3 py-1.5 bg-gray-100 dark:bg-gray-800 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                {f}
              </span>
            ))}
          </div>
        </div>
        
        <div className="mt-6 pb-8">
          <a 
            href={`https://www.openstreetmap.org/directions?from=&to=${place.coordinates[0]}%2C${place.coordinates[1]}`}
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full py-3.5 bg-vibe-productive text-white text-center rounded-xl font-semibold hover:opacity-90 transition-opacity"
          >
            Построить маршрут
          </a>
        </div>
      </div>
    </div>
  );
}
