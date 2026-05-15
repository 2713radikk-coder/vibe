import { useState } from 'react';
import type { Place, Event, Vibe } from '../types';
import { Star, Calendar, MapPin, Users, ChevronUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

interface BottomSheetProps {
  places: Place[];
  events: Event[];
  vibes: Vibe[];
  onPlaceClick: (place: Place) => void;
  onEventClick: (event: Event) => void;
}

export default function BottomSheet({ places, events, vibes, onPlaceClick, onEventClick }: BottomSheetProps) {
  const [expanded, setExpanded] = useState(false);
  const [activeTab, setActiveTab] = useState<'places' | 'events'>('places');
  const navigate = useNavigate();
  
  const getVibe = (id: string) => vibes.find(v => v.id === id);
  const getPrice = (level: number) => '₽'.repeat(level);
  
  return (
    <div 
      className={`absolute bottom-0 left-0 right-0 bg-white dark:bg-gray-900 rounded-t-3xl shadow-2xl transition-all duration-300 z-20 border-t border-gray-200 dark:border-gray-700 ${
        expanded ? 'h-[70vh]' : 'h-auto'
      }`}
    >
      <div 
        className="flex flex-col items-center pt-2 pb-1 cursor-pointer"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="w-10 h-1 bg-gray-300 dark:bg-gray-600 rounded-full mb-2" />
        <ChevronUp className={`w-5 h-5 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </div>
      
      <div className="flex border-b border-gray-200 dark:border-gray-700 px-4">
        <button
          onClick={() => setActiveTab('places')}
          className={`flex-1 pb-3 text-sm font-medium transition-colors ${
            activeTab === 'places'
              ? 'text-vibe-productive border-b-2 border-vibe-productive'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          Места ({places.length})
        </button>
        <button
          onClick={() => setActiveTab('events')}
          className={`flex-1 pb-3 text-sm font-medium transition-colors ${
            activeTab === 'events'
              ? 'text-vibe-productive border-b-2 border-vibe-productive'
              : 'text-gray-500 dark:text-gray-400'
          }`}
        >
          События ({events.length})
        </button>
      </div>
      
      <div className={`overflow-y-auto custom-scrollbar px-4 py-3 ${expanded ? 'h-[calc(70vh-100px)]' : 'max-h-[35vh]'}`}>
        {activeTab === 'places' ? (
          <div className="space-y-3">
            {places.map(place => (
              <div
                key={place.id}
                onClick={() => { onPlaceClick(place); navigate(`/place/${place.id}`); }}
                className="flex gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
              >
                <img 
                  src={place.photos[0]} 
                  alt={place.name}
                  className="w-20 h-20 rounded-xl object-cover flex-shrink-0"
                  loading="lazy"
                />
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate dark:text-white">{place.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3" /> {place.address}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center gap-0.5">
                      <Star className="w-3.5 h-3.5 text-yellow-400 fill-yellow-400" />
                      <span className="text-xs font-medium dark:text-white">{place.rating}</span>
                    </div>
                    <span className="text-xs text-vibe-cozy font-medium">{getPrice(place.priceLevel)}</span>
                    <div className="flex gap-1 ml-auto">
                      {place.vibes.slice(0, 2).map(v => {
                        const vibe = getVibe(v);
                        return (
                          <span 
                            key={v} 
                            className="text-[10px] px-1.5 py-0.5 rounded-full text-white"
                            style={{ background: vibe?.color }}
                          >
                            {vibe?.icon}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-3">
            {events.map(event => (
              <div
                key={event.id}
                onClick={() => { onEventClick(event); navigate(`/event/${event.id}`); }}
                className="flex gap-3 p-3 rounded-2xl bg-gray-50 dark:bg-gray-800 hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer transition-colors"
              >
                <div className="w-20 h-20 rounded-xl overflow-hidden flex-shrink-0 relative">
                  <img 
                    src={event.photo || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200'} 
                    alt={event.name}
                    className="w-full h-full object-cover"
                    loading="lazy"
                  />
                  <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-1">
                    <span className="text-[10px] text-white font-medium">
                      {event.price === 0 ? 'Бесплатно' : `${event.price} ₽`}
                    </span>
                  </div>
                </div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-semibold text-sm truncate dark:text-white">{event.name}</h3>
                  <p className="text-xs text-gray-500 dark:text-gray-400 flex items-center gap-1 mt-0.5">
                    <Calendar className="w-3 h-3" />
                    {new Date(event.startDate).toLocaleDateString('ru-RU', { 
                      day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' 
                    })}
                  </p>
                  <div className="flex items-center gap-2 mt-1.5">
                    <div className="flex items-center gap-0.5 text-gray-500 dark:text-gray-400">
                      <Users className="w-3.5 h-3.5" />
                      <span className="text-xs">{event.going}</span>
                    </div>
                    <div className="flex gap-1 ml-auto">
                      {event.vibes.slice(0, 2).map(v => {
                        const vibe = getVibe(v);
                        return (
                          <span 
                            key={v} 
                            className="text-[10px] px-1.5 py-0.5 rounded-full text-white"
                            style={{ background: vibe?.color }}
                          >
                            {vibe?.icon}
                          </span>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
