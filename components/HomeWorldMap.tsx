import React, { useMemo } from 'react';
import { MapContainer, TileLayer, CircleMarker, Tooltip, ZoomControl } from 'react-leaflet';
import { ATLAS_LOCATIONS, CITY_QUICK_JUMPS } from '../data/literaryAtlasData';

interface Props {
  onOpenCity: (city: string) => void;
}

/**
 * Compact, flat world map for the homepage hero: one cobalt marker per city
 * (sized by verified site count) plus small ink dots for individual sites.
 * Clicking a city opens it in the full World Map.
 */
const HomeWorldMap: React.FC<Props> = ({ onOpenCity }) => {
  const cities = useMemo(() => {
    const counts: Record<string, number> = {};
    ATLAS_LOCATIONS.forEach(l => { counts[l.city] = (counts[l.city] || 0) + 1; });
    return CITY_QUICK_JUMPS
      .filter(c => c.name !== 'World')
      .map(c => ({ ...c, count: counts[c.name] || 0 }));
  }, []);

  return (
    <div className="relative h-[340px] sm:h-[420px] lg:h-full lg:min-h-[560px] w-full">
      <MapContainer
        center={[38, 18]}
        zoom={2}
        minZoom={1}
        maxZoom={6}
        scrollWheelZoom={false}
        worldCopyJump
        className="h-full w-full"
        attributionControl
        zoomControl={false}
      >
        <ZoomControl position="topright" />
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/light_nolabels/{z}/{x}/{y}{r}.png"
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
        />
        {ATLAS_LOCATIONS.map(loc => (
          <CircleMarker
            key={loc.id}
            center={[loc.latitude, loc.longitude]}
            radius={2.5}
            pathOptions={{ color: '#111110', weight: 0, fillColor: '#111110', fillOpacity: 0.55 }}
            interactive={false}
          />
        ))}
        {cities.map(city => (
          <CircleMarker
            key={city.name}
            center={[city.lat, city.lng]}
            radius={Math.min(13, 6 + city.count)}
            pathOptions={{ color: '#FFFFFF', weight: 2, fillColor: '#1E40FF', fillOpacity: 0.95 }}
            eventHandlers={{ click: () => onOpenCity(city.name) }}
          >
            <Tooltip direction="top" offset={[0, -6]}>
              <span className="font-semibold">{city.name}</span>
              {city.count > 0 && <span> · {city.count} {city.count === 1 ? 'site' : 'sites'}</span>}
            </Tooltip>
          </CircleMarker>
        ))}
      </MapContainer>
      <div className="pointer-events-none absolute left-4 top-4 z-[400] bg-surface border border-hairline px-3 py-2 rounded-md">
        <div className="text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">World Map</div>
        <div className="text-xs text-ink">Tap a city to explore</div>
      </div>
    </div>
  );
};

export default HomeWorldMap;
