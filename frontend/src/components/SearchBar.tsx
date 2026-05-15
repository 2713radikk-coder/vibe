import { useState } from 'react';
import { Search, MapPin } from 'lucide-react';

interface SearchBarProps {
  onSearch: (query: string) => void;
  city: string;
  onCityChange: (city: string) => void;
}

export default function SearchBar({ onSearch, city, onCityChange }: SearchBarProps) {
  const [query, setQuery] = useState('');
  const [showCityMenu, setShowCityMenu] = useState(false);
  
  const cities = [
    { id: 'moscow', name: 'Москва' },
    { id: 'spb', name: 'Санкт-Петербург' },
    { id: 'kazan', name: 'Казань' },
  ];
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(query);
  };
  
  return (
    <div className="relative z-30">
      <form onSubmit={handleSubmit} className="flex items-center gap-2 px-4 py-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Поиск по месту или событию..."
            className="w-full pl-10 pr-4 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-vibe-productive dark:text-white"
          />
        </div>
        <div className="relative">
          <button
            type="button"
            onClick={() => setShowCityMenu(!showCityMenu)}
            className="flex items-center gap-1 px-3 py-2.5 bg-gray-100 dark:bg-gray-800 rounded-xl text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
          >
            <MapPin className="w-4 h-4 text-vibe-productive" />
            <span className="hidden sm:inline">
              {cities.find(c => c.id === city)?.name}
            </span>
          </button>
          {showCityMenu && (
            <div className="absolute right-0 top-full mt-1 w-48 bg-white dark:bg-gray-800 rounded-xl shadow-lg border border-gray-200 dark:border-gray-700 overflow-hidden">
              {cities.map(c => (
                <button
                  key={c.id}
                  onClick={() => { onCityChange(c.id); setShowCityMenu(false); }}
                  className={`w-full text-left px-4 py-2.5 text-sm hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors ${
                    city === c.id ? 'bg-vibe-productive/10 text-vibe-productive font-medium' : ''
                  }`}
                >
                  {c.name}
                </button>
              ))}
            </div>
          )}
        </div>
      </form>
    </div>
  );
}
