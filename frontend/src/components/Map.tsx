import { useEffect, useContext, useMemo } from 'react';
import { MapContainer, TileLayer, Marker, Popup, Tooltip, useMap } from 'react-leaflet';
import L from 'leaflet';
import type { Place, Event, Vibe } from '../types';
import { AppContext } from '../App';
import { useNavigate } from 'react-router-dom';

interface MapProps {
  places: Place[];
  events: Event[];
  selectedVibe: string | null;
  center?: [number, number];
}

function createPlaceIcon(vibeId: string, vibes: Vibe[]) {
  const vibe = vibes.find(v => v.id === vibeId);
  const color = vibe?.color || '#666';
  const icon = vibe?.icon || '📍';
  const size = 32;
  
  return L.divIcon({
    className: 'place-marker-root',
    html: `<div class="place-marker" style="background:${color};width:${size}px;height:${size}px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:16px;border:3px solid white;box-shadow:0 2px 8px rgba(0,0,0,0.3);cursor:pointer;">${icon}</div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function createEventIcon(photo: string | undefined, vibeId: string, vibes: Vibe[], eventId: string) {
  const vibe = vibes.find(v => v.id === vibeId);
  const color = vibe?.color || '#E8927C';
  const size = 46;
  const img = photo || 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=200';
  const fallbackIcon = vibe?.icon || '🎉';
  
  return L.divIcon({
    className: 'event-marker-root',
    html: `<div id="ev-${eventId}" class="event-marker-inner" style="width:${size}px;height:${size}px;border-radius:50%;border:3px solid ${color};overflow:hidden;background:${color};box-shadow:0 2px 10px rgba(0,0,0,0.35);cursor:pointer;transition:transform .25s ease,box-shadow .25s ease;">
      <img src="${img}" width="${size}" height="${size}" style="width:100%;height:100%;object-fit:cover;display:block;" onerror="this.style.display='none';this.parentElement.innerHTML='<div style=display:flex;align-items:center;justify-content:center;height:100%;font-size:22px;>${fallbackIcon}</div>';" />
    </div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
    popupAnchor: [0, -size / 2],
  });
}

function MapController({ center }: { center?: [number, number] }) {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, 14, { animate: true });
    }
  }, [center, map]);
  return null;
}

export default function Map({ places, events, selectedVibe, center }: MapProps) {
  const { vibes } = useContext(AppContext);
  const navigate = useNavigate();
  const defaultCenter: [number, number] = [55.7963, 49.1088];
  
  const filteredPlaces = useMemo(() => {
    if (!selectedVibe) return places;
    return places.filter(p => p.vibes.includes(selectedVibe));
  }, [places, selectedVibe]);
  
  const filteredEvents = useMemo(() => {
    if (!selectedVibe) return events;
    return events.filter(e => e.vibes.includes(selectedVibe));
  }, [events, selectedVibe]);
  
  const getPrimaryVibe = (vibeIds: string[]) => vibeIds[0] || '';
  
  return (
    <MapContainer
      center={defaultCenter}
      zoom={13}
      style={{ height: '100%', width: '100%' }}
      zoomControl={false}
      attributionControl={false}
    >
      <TileLayer
        url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
      />
      <MapController center={center} />
      
      {filteredPlaces.map(place => (
        <Marker
          key={place.id}
          position={place.coordinates}
          icon={createPlaceIcon(getPrimaryVibe(place.vibes), vibes)}
          eventHandlers={{
            click: () => navigate(`/place/${place.id}`),
          }}
        >
          <Popup>
            <div className="text-sm">
              <h3 className="font-semibold">{place.name}</h3>
              <p className="text-gray-500 text-xs">{place.address}</p>
              <div className="flex gap-1 mt-1">
                {place.vibes.map(v => {
                  const vibe = vibes.find(vb => vb.id === v);
                  return (
                    <span key={v} style={{ background: vibe?.color }} className="text-white text-[10px] px-1.5 py-0.5 rounded-full">
                      {vibe?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
      
      {filteredEvents.map(event => (
        <Marker
          key={event.id}
          position={event.coordinates}
          icon={createEventIcon(event.photo, getPrimaryVibe(event.vibes), vibes, event.id)}
          eventHandlers={{
            click: () => navigate(`/event/${event.id}`),
            mouseover: (e) => {
              const el = e.target.getElement();
              if (el) {
                const inner = el.querySelector('.event-marker-inner') as HTMLElement;
                if (inner) {
                  inner.style.transform = 'scale(1.3)';
                  inner.style.boxShadow = '0 8px 24px rgba(0,0,0,0.45)';
                  inner.style.zIndex = '1000';
                }
              }
              e.target.openTooltip();
            },
            mouseout: (e) => {
              const el = e.target.getElement();
              if (el) {
                const inner = el.querySelector('.event-marker-inner') as HTMLElement;
                if (inner) {
                  inner.style.transform = 'scale(1)';
                  inner.style.boxShadow = '0 2px 10px rgba(0,0,0,0.35)';
                  inner.style.zIndex = 'auto';
                }
              }
              e.target.closeTooltip();
            },
          }}
        >
          <Tooltip 
            direction="top" 
            offset={[0, -28]} 
            opacity={1}
            className="event-tooltip"
            permanent={false}
          >
            <div className="max-w-[220px]">
              <p className="font-semibold text-sm leading-tight">{event.name}</p>
              <p className="text-xs text-gray-600 mt-1 line-clamp-3">{event.description}</p>
              <p className="text-[10px] text-gray-400 mt-1.5">
                {new Date(event.startDate).toLocaleDateString('ru-RU', {day:'numeric', month:'long'})} · {event.price === 0 ? 'Бесплатно' : `${event.price} ₽`}
              </p>
            </div>
          </Tooltip>
          <Popup>
            <div className="text-sm">
              <h3 className="font-semibold">{event.name}</h3>
              <p className="text-gray-500 text-xs">
                {new Date(event.startDate).toLocaleDateString('ru-RU')}
              </p>
              <div className="flex gap-1 mt-1">
                {event.vibes.map(v => {
                  const vibe = vibes.find(vb => vb.id === v);
                  return (
                    <span key={v} style={{ background: vibe?.color }} className="text-white text-[10px] px-1.5 py-0.5 rounded-full">
                      {vibe?.name}
                    </span>
                  );
                })}
              </div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
