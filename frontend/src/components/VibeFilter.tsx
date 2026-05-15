import { useContext } from 'react';
import { AppContext } from '../App';

interface VibeFilterProps {
  selected: string | null;
  onSelect: (vibeId: string | null) => void;
}

export default function VibeFilter({ selected, onSelect }: VibeFilterProps) {
  const { vibes } = useContext(AppContext);
  
  return (
    <div className="flex gap-1.5 overflow-x-auto px-3 py-2 custom-scrollbar bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm border-b border-gray-200 dark:border-gray-700">
      <button
        onClick={() => onSelect(null)}
        className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
          selected === null
            ? 'bg-gray-900 text-white dark:bg-white dark:text-gray-900'
            : 'bg-gray-100 text-gray-600 dark:bg-gray-800 dark:text-gray-300 hover:bg-gray-200 dark:hover:bg-gray-700'
        }`}
      >
        Все
      </button>
      {vibes.map(vibe => (
        <button
          key={vibe.id}
          onClick={() => onSelect(vibe.id === selected ? null : vibe.id)}
          className={`flex-shrink-0 flex items-center gap-1 px-2.5 py-1.5 rounded-full text-xs font-medium transition-all border-2 ${
            selected === vibe.id
              ? 'border-current bg-white dark:bg-gray-800'
              : 'border-transparent bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700'
          }`}
          style={{
            color: selected === vibe.id ? vibe.color : undefined,
          }}
        >
          <span>{vibe.icon}</span>
          <span>{vibe.name}</span>
        </button>
      ))}
    </div>
  );
}
