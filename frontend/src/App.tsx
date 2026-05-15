import { Routes, Route } from 'react-router-dom'
import { useState, useEffect, createContext } from 'react'
import Home from './pages/Home'
import PlaceDetail from './pages/PlaceDetail'
import EventDetail from './pages/EventDetail'
import type { Vibe } from './types'
import { api } from './utils/api'

interface AppContextType {
  vibes: Vibe[];
  selectedCity: string;
  setSelectedCity: (city: string) => void;
  darkMode: boolean;
  setDarkMode: (v: boolean) => void;
}

export const AppContext = createContext<AppContextType>({
  vibes: [],
  selectedCity: 'moscow',
  setSelectedCity: () => {},
  darkMode: false,
  setDarkMode: () => {},
});

function App() {
  const [vibes, setVibes] = useState<Vibe[]>([]);
  const [selectedCity, setSelectedCity] = useState('kazan');
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    api.vibes.list().then(setVibes).catch(console.error);
    
    const saved = localStorage.getItem('darkMode');
    if (saved) setDarkMode(JSON.parse(saved));
    
    const savedCity = localStorage.getItem('selectedCity');
    if (savedCity) setSelectedCity(savedCity);
  }, []);

  useEffect(() => {
    localStorage.setItem('darkMode', JSON.stringify(darkMode));
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem('selectedCity', selectedCity);
  }, [selectedCity]);

  return (
    <AppContext.Provider value={{ vibes, selectedCity, setSelectedCity, darkMode, setDarkMode }}>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/place/:id" element={<PlaceDetail />} />
        <Route path="/event/:id" element={<EventDetail />} />
      </Routes>
    </AppContext.Provider>
  );
}

export default App
