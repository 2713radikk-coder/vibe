import { useState, useEffect, useContext, useCallback } from 'react';
import type { Place, Event } from '../types';
import { AppContext } from '../App';
import { api } from '../utils/api';
import Map from '../components/Map';
import VibeFilter from '../components/VibeFilter';
import SearchBar from '../components/SearchBar';
import BottomSheet from '../components/BottomSheet';
import AddEventModal from '../components/AddEventModal';
import { Plus } from 'lucide-react';

export default function Home() {
  const { selectedCity, setSelectedCity, vibes } = useContext(AppContext);
  const [places, setPlaces] = useState<Place[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [selectedVibe, setSelectedVibe] = useState<string | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [mapCenter, setMapCenter] = useState<[number, number] | undefined>(undefined);
  const [loading, setLoading] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  
  const cityCenters: Record<string, [number, number]> = {
    moscow: [55.7558, 37.6173],
    spb: [59.9343, 30.3351],
    kazan: [55.7963, 49.1088],
  };

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
      const [placesData, eventsData] = await Promise.all([
        api.places.list({ city: selectedCity, vibe: selectedVibe || '', search: searchQuery }),
        api.events.list({ city: selectedCity, vibe: selectedVibe || '', search: searchQuery }),
      ]);
      setPlaces(placesData);
      setEvents(eventsData);
    } catch (err) {
      console.error('Failed to fetch data:', err);
    } finally {
      setLoading(false);
    }
  }, [selectedCity, selectedVibe, searchQuery]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  useEffect(() => {
    setMapCenter(cityCenters[selectedCity]);
  }, [selectedCity]);

  const handlePlaceClick = useCallback((place: Place) => {
    setMapCenter(place.coordinates);
  }, []);

  const handleEventClick = useCallback((event: Event) => {
    setMapCenter(event.coordinates);
  }, []);

  const handleAddEvent = useCallback((data: {
    name: string;
    description: string;
    date: string;
    time: string;
    photo: string;
  }) => {
    const newEvent: Event = {
      id: `local-${Date.now()}`,
      name: data.name,
      description: data.description,
      organizer: 'Вы',
      startDate: `${data.date}T${data.time}:00`,
      endDate: `${data.date}T${data.time}:00`,
      coordinates: cityCenters[selectedCity],
      vibes: ['community'],
      type: 'once',
      price: 0,
      ageLimit: 0,
      tags: [],
      going: 1,
      photo: data.photo || undefined,
      city: selectedCity,
    };
    setEvents(prev => [newEvent, ...prev]);
  }, [selectedCity]);

  return (
    <div className="h-screen w-screen relative overflow-hidden bg-white dark:bg-gray-900">
      {/* Карта на весь экран */}
      <div className="absolute inset-0 z-0">
        <Map 
          places={places} 
          events={events} 
          selectedVibe={selectedVibe}
          center={mapCenter}
        />
      </div>
      
      {/* Верхняя панель поверх карты */}
      <div className="absolute top-0 left-0 right-0 z-20 pointer-events-none">
        <div className="pointer-events-auto">
          <SearchBar 
            city={selectedCity} 
            onCityChange={setSelectedCity}
            onSearch={setSearchQuery}
          />
        </div>
        <div className="pointer-events-auto">
          <VibeFilter selected={selectedVibe} onSelect={setSelectedVibe} />
        </div>
      </div>
      
      {/* Кнопка добавления события */}
      <button
        onClick={() => setShowAddModal(true)}
        className="absolute bottom-[260px] right-4 z-20 w-12 h-12 bg-vibe-productive text-white rounded-full shadow-lg flex items-center justify-center hover:scale-105 transition-transform pointer-events-auto"
        title="Добавить событие"
      >
        <Plus className="w-6 h-6" />
      </button>
      
      {/* Нижняя панель поверх карты */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <div className="pointer-events-auto">
          <BottomSheet
            places={places}
            events={events}
            vibes={vibes}
            onPlaceClick={handlePlaceClick}
            onEventClick={handleEventClick}
          />
        </div>
      </div>
      
      {/* Лоадер */}
      {loading && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm pointer-events-auto">
          <div className="w-8 h-8 border-4 border-vibe-productive border-t-transparent rounded-full animate-spin" />
        </div>
      )}
      
      {/* Модалка добавления события */}
      <AddEventModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        onAdd={handleAddEvent}
      />
    </div>
  );
}
