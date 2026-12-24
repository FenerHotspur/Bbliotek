import React, { useEffect, useMemo, useState } from 'react';
import { MapContainer, TileLayer, Marker, Popup, CircleMarker, useMap } from 'react-leaflet';
import L from 'leaflet';
import { ATLAS_LOCATIONS, CITY_QUICK_JUMPS, READING_TOGETHER_PULSES } from '../data/literaryAtlasData';
import { AtlasCategory, AtlasLocationRecord, Language, ReadingTogetherPulse, VisitedLocation } from '../types';
import {
  MapPin, BookOpen, Library, Landmark, Feather, Film, Archive, Search,
  X, ExternalLink, CheckCircle, Users, ShieldCheck, Globe, Sparkles, Navigation
} from 'lucide-react';

interface Props {
  initialCity?: string | null;
  initialFocusCoords?: { lat: number; lng: number; zoom?: number } | null;
  language?: Language;
  onVisitLocation?: (loc: VisitedLocation) => void;
  onOpenBook?: (bookTitle: string) => void;
}

const CATEGORY_META: Record<AtlasCategory, { label: string; color: string; short: string }> = {
  setting: { label: 'Fictional Settings', color: '#1E40FF', short: 'Setting' },
  author: { label: 'Author Places', color: '#E03C1F', short: 'Author' },
  landmark: { label: 'Landmarks', color: '#5B5B56', short: 'Landmark' },
  library: { label: 'Libraries', color: '#111110', short: 'Library' },
  bookstore: { label: 'Bookstores', color: '#7A8CFF', short: 'Bookshop' },
  archive: { label: 'Museums & Archives', color: '#A6A69F', short: 'Archive' },
  adaptation: { label: 'Film Locations', color: '#F08A75', short: 'Cinema' },
};

const createPinIcon = (category: AtlasCategory, isSelected: boolean) => {
  const meta = CATEGORY_META[category];
  const size = isSelected ? 24 : 16;
  const ring = isSelected ? `box-shadow:0 0 0 5px ${meta.color}33;` : `box-shadow:0 1px 3px rgba(17,17,16,0.25);`;
  return L.divIcon({
    className: 'bibliotek-pin',
    html: `<div style="width:${size}px;height:${size}px;border-radius:9999px;background:${meta.color};border:2px solid #FFFFFF;${ring}transition:all .2s ease;"></div>`,
    iconSize: [size, size],
    iconAnchor: [size / 2, size / 2],
  });
};

function FlyController({ target }: { target: { lat: number; lng: number; zoom: number } | null }) {
  const map = useMap();
  useEffect(() => {
    const t = setTimeout(() => map.invalidateSize(), 120);
    return () => clearTimeout(t);
  }, [map]);

  useEffect(() => {
    if (target) {
      map.flyTo([target.lat, target.lng], target.zoom, { duration: 1.25 });
    }
  }, [target, map]);

  return null;
}

const CategoryIcon: React.FC<{ category: AtlasCategory; className?: string }> = ({ category, className = 'w-4 h-4' }) => {
  switch (category) {
    case 'library': return <Library className={className} />;
    case 'bookstore': return <BookOpen className={className} />;
    case 'author': return <Feather className={className} />;
    case 'landmark': return <Landmark className={className} />;
    case 'archive': return <Archive className={className} />;
    case 'adaptation': return <Film className={className} />;
    default: return <MapPin className={className} />;
  }
};

export const WorldLiteraryAtlas: React.FC<Props> = ({
  initialCity,
  initialFocusCoords,
  onVisitLocation,
  onOpenBook,
}) => {
  const [activeCategories, setActiveCategories] = useState<Set<AtlasCategory>>(new Set());
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLoc, setSelectedLoc] = useState<AtlasLocationRecord | null>(null);
  const [selectedPulse, setSelectedPulse] = useState<ReadingTogetherPulse | null>(null);
  const [showReadingTogether, setShowReadingTogether] = useState(true);
  const [optInShare, setOptInShare] = useState(false);
  const [checkedInIds, setCheckedInIds] = useState<Set<string>>(new Set());
  const [flyTarget, setFlyTarget] = useState<{ lat: number; lng: number; zoom: number } | null>(() => {
    if (initialFocusCoords) return { lat: initialFocusCoords.lat, lng: initialFocusCoords.lng, zoom: initialFocusCoords.zoom ?? 12 };
    if (initialCity) {
      const found = CITY_QUICK_JUMPS.find(c => c.name.toLowerCase() === initialCity.toLowerCase());
      if (found) return { lat: found.lat, lng: found.lng, zoom: found.zoom };
    }
    return { lat: 46, lng: 14, zoom: 3 };
  });

  useEffect(() => {
    if (initialFocusCoords) {
      setFlyTarget({ lat: initialFocusCoords.lat, lng: initialFocusCoords.lng, zoom: initialFocusCoords.zoom ?? 12 });
    }
  }, [initialFocusCoords]);

  const toggleCategory = (cat: AtlasCategory) => {
    setActiveCategories(prev => {
      const next = new Set(prev);
      if (next.has(cat)) next.delete(cat);
      else next.add(cat);
      return next;
    });
  };

  const filteredLocations = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return ATLAS_LOCATIONS.filter(loc => {
      const matchesCat = activeCategories.size === 0 || activeCategories.has(loc.category);
      if (!matchesCat) return false;
      if (!q) return true;
      return (
        loc.name.toLowerCase().includes(q) ||
        loc.city.toLowerCase().includes(q) ||
        loc.country.toLowerCase().includes(q) ||
        loc.connectedBooks.some(b => b.toLowerCase().includes(q)) ||
        loc.connectedAuthors.some(a => a.toLowerCase().includes(q)) ||
        (loc.movement || '').toLowerCase().includes(q)
      );
    });
  }, [activeCategories, searchQuery]);

  const handleCityJump = (city: typeof CITY_QUICK_JUMPS[number]) => {
    setFlyTarget({ lat: city.lat, lng: city.lng, zoom: city.zoom });
    setSelectedLoc(null);
    setSelectedPulse(null);
  };

  const handleCheckIn = (loc: AtlasLocationRecord) => {
    setCheckedInIds(prev => new Set(prev).add(loc.id));
    if (onVisitLocation) {
      onVisitLocation({
        id: loc.id,
        name: loc.name,
        type: loc.category === 'library' ? 'library' : loc.category === 'bookstore' ? 'bookstore' : loc.category === 'archive' ? 'museum' : 'setting',
        date: new Date().toLocaleDateString(),
        address: loc.address || `${loc.city}, ${loc.country}`,
        coordinates: { lat: loc.latitude, lng: loc.longitude },
      });
    }
  };

  return (
    <div className="h-full flex flex-col gap-3 animate-fadeIn">
      {/* Header + Controls */}
      <div className="glass-panel rounded-2xl p-4 space-y-3 shrink-0">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3">
          <div>
            <div className="flex items-center gap-2 text-cobalt text-xs font-semibold uppercase tracking-[0.2em]">
              <Globe className="w-3.5 h-3.5" /> Interactive Cartography
            </div>
            <h2 className="text-2xl md:text-3xl font-serif font-semibold text-ink">World Literary Atlas</h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative flex-1 min-w-[210px] sm:w-64">
              <Search className="w-4 h-4 text-cobalt absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={e => setSearchQuery(e.target.value)}
                placeholder="City, author, book, library..."
                className="w-full pl-9 pr-3 py-2 rounded-xl bg-canvas border border-hairline text-sm text-ink placeholder:text-graphite/70 focus:outline-none focus:border-cobalt"
              />
            </div>

            <button
              onClick={() => setShowReadingTogether(v => !v)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold border transition-all ${
                showReadingTogether
                  ? 'bg-cobalt/20 border-cobalt text-cobalt'
                  : 'bg-canvas border-hairline text-graphite hover:border-cobalt'
              }`}
              title="Toggle anonymous city-level Reading Together pulses"
            >
              <Users className="w-3.5 h-3.5" />
              Reading Together
            </button>
          </div>
        </div>

        {/* City Quick-Jumps */}
        <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
          {CITY_QUICK_JUMPS.map(city => (
            <button
              key={city.name}
              onClick={() => handleCityJump(city)}
              className="px-3 py-1 rounded-full text-xs font-medium bg-canvas border border-hairline text-graphite hover:border-cobalt hover:text-cobalt transition-colors whitespace-nowrap"
            >
              {city.name}
            </button>
          ))}
        </div>

        {/* Category Filters */}
        <div className="flex flex-wrap items-center gap-1.5">
          {(Object.keys(CATEGORY_META) as AtlasCategory[]).map(cat => {
            const meta = CATEGORY_META[cat];
            const active = activeCategories.has(cat);
            return (
              <button
                key={cat}
                onClick={() => toggleCategory(cat)}
                className={`flex items-center gap-1.5 px-2.5 py-1 rounded-lg text-xs font-medium border transition-all ${
                  active
                    ? 'bg-cobalt/20 border-cobalt text-ink'
                    : 'bg-transparent border-hairline text-graphite hover:text-ink hover:border-ink/40'
                }`}
              >
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: meta.color }} />
                {meta.label}
              </button>
            );
          })}
          {activeCategories.size > 0 && (
            <button
              onClick={() => setActiveCategories(new Set())}
              className="text-xs text-cobalt hover:underline px-2"
            >
              Clear filters ({filteredLocations.length})
            </button>
          )}
        </div>
      </div>

      {/* Main Map + Detail Drawer */}
      <div className="flex-1 relative rounded-2xl overflow-hidden border border-hairline min-h-[420px] shadow-soft">
        <MapContainer
          center={[46, 14]}
          zoom={3}
          scrollWheelZoom={true}
          className="h-full w-full z-0"
          worldCopyJump={true}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
            maxZoom={19}
            className="map-light"
          />
          <FlyController target={flyTarget} />

          {filteredLocations.map(loc => (
            <Marker
              key={loc.id}
              position={[loc.latitude, loc.longitude]}
              icon={createPinIcon(loc.category, selectedLoc?.id === loc.id)}
              eventHandlers={{
                click: () => {
                  setSelectedLoc(loc);
                  setSelectedPulse(null);
                  setFlyTarget({ lat: loc.latitude, lng: loc.longitude, zoom: Math.max(12, 5) });
                }
              }}
            >
              <Popup>
                <div className="min-w-[200px] space-y-1">
                  <div className="text-[10px] uppercase tracking-wider font-bold" style={{ color: CATEGORY_META[loc.category].color }}>
                    {CATEGORY_META[loc.category].short} • {loc.city}
                  </div>
                  <div className="font-serif text-base font-bold text-ink">{loc.name}</div>
                  <p className="text-xs text-graphite line-clamp-3">{loc.summary}</p>
                </div>
              </Popup>
            </Marker>
          ))}

          {showReadingTogether && READING_TOGETHER_PULSES.map(pulse => (
            <CircleMarker
              key={pulse.id}
              center={[pulse.latitude + 0.015, pulse.longitude + 0.015]}
              radius={10}
              pathOptions={{ color: '#1E40FF', fillColor: '#1E40FF', fillOpacity: 0.12, weight: 1.5, dashArray: '4 4' }}
              eventHandlers={{
                click: () => {
                  setSelectedPulse(pulse);
                  setSelectedLoc(null);
                }
              }}
            >
              <Popup>
                <div className="text-xs space-y-1">
                  <div className="text-cobalt font-bold uppercase tracking-wider text-[10px]">Reading Together (Illustrative)</div>
                  <div className="font-serif text-sm font-bold">{pulse.city} — {pulse.bookTitle}</div>
                  <div className="text-graphite">{pulse.activeReaders} reading now · {pulse.completedReaders} completed</div>
                </div>
              </Popup>
            </CircleMarker>
          ))}
        </MapContainer>

        {/* Bottom-left legend / privacy pill */}
        <div className="absolute bottom-3 left-3 z-[400] glass-panel rounded-xl px-3 py-2 text-[11px] text-graphite flex flex-wrap items-center gap-3 max-w-[92%]">
          <span className="flex items-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-cobalt" />
            <span>{filteredLocations.length} verified sites</span>
          </span>
          {showReadingTogether && (
            <button
              onClick={() => setOptInShare(v => !v)}
              className="flex items-center gap-1.5 text-cobalt hover:underline"
            >
              <Sparkles className="w-3 h-3" />
              {optInShare ? 'Visibility: Opted in (city-level demo)' : 'Opt in to Reading Together'}
            </button>
          )}
        </div>

        {/* Slide-over Detail Drawer for Location */}
        {selectedLoc && (
          <div className="absolute top-3 right-3 bottom-3 w-[calc(100%-24px)] sm:w-96 z-[500] glass-panel rounded-2xl p-5 overflow-y-auto shadow-2xl animate-slideInLeft flex flex-col gap-4">
            <div className="flex items-start justify-between gap-2">
              <div>
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider" style={{ color: CATEGORY_META[selectedLoc.category].color }}>
                  <CategoryIcon category={selectedLoc.category} className="w-3.5 h-3.5" />
                  {CATEGORY_META[selectedLoc.category].label}
                </div>
                <h3 className="font-serif text-2xl font-bold text-ink mt-1 leading-tight">{selectedLoc.name}</h3>
                <p className="text-xs text-graphite mt-0.5">{selectedLoc.city}, {selectedLoc.country} · {selectedLoc.era}</p>
              </div>
              <button onClick={() => setSelectedLoc(null)} className="p-1.5 rounded-lg hover:bg-canvas text-graphite">
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-sm text-ink leading-relaxed">{selectedLoc.summary}</p>

            {selectedLoc.connectedBooks.length > 0 && (
              <div>
                <div className="text-[11px] uppercase tracking-wider text-cobalt font-semibold mb-2">Connected Books</div>
                <div className="flex flex-wrap gap-1.5">
                  {selectedLoc.connectedBooks.map(book => (
                    <button
                      key={book}
                      onClick={() => onOpenBook?.(book)}
                      className="px-2.5 py-1 rounded-lg bg-canvas border border-hairline text-xs text-cobalt hover:bg-cobalt/20 transition-colors"
                    >
                      {book}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {selectedLoc.connectedAuthors.length > 0 && (
              <div>
                <div className="text-[11px] uppercase tracking-wider text-cobalt font-semibold mb-1.5">Authors</div>
                <p className="text-sm text-ink">{selectedLoc.connectedAuthors.join(', ')}</p>
              </div>
            )}

            {selectedLoc.address && (
              <div className="text-xs text-graphite flex items-start gap-2">
                <Navigation className="w-3.5 h-3.5 text-cobalt mt-0.5 shrink-0" />
                <span>{selectedLoc.address}</span>
              </div>
            )}

            {selectedLoc.accessibility && (
              <div className="text-xs text-cobalt bg-cobalt/10 border border-hairline rounded-xl p-2.5">
                <strong>Accessibility:</strong> {selectedLoc.accessibility}
              </div>
            )}

            <div className="flex flex-wrap gap-2 mt-auto pt-2 border-t border-hairline">
              <button
                onClick={() => handleCheckIn(selectedLoc)}
                disabled={checkedInIds.has(selectedLoc.id)}
                className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-cobalt text-white font-bold text-xs hover:bg-cobalt-hover transition-colors disabled:opacity-60"
              >
                <CheckCircle className="w-3.5 h-3.5" />
                {checkedInIds.has(selectedLoc.id) ? 'Logged in Passport' : 'Log Literary Visit'}
              </button>
              {selectedLoc.website && (
                <a
                  href={selectedLoc.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1.5 px-3 py-2 rounded-xl border border-hairline text-cobalt text-xs font-semibold hover:bg-cobalt/15"
                >
                  Official Site <ExternalLink className="w-3 h-3" />
                </a>
              )}
            </div>

            <div className="text-[10px] text-graphite flex items-center justify-between">
              <span>Source: {selectedLoc.source}</span>
              <span>Verified {selectedLoc.lastVerified}</span>
            </div>
          </div>
        )}

        {/* Slide-over Detail Drawer for Reading Together Pulse */}
        {selectedPulse && (
          <div className="absolute top-3 right-3 w-[calc(100%-24px)] sm:w-88 z-[500] glass-panel rounded-2xl p-5 shadow-2xl animate-slideInLeft space-y-3">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[10px] uppercase tracking-widest text-cobalt font-bold">Reading Together · Illustrative</div>
                <h3 className="font-serif text-xl font-bold text-ink mt-1">{selectedPulse.city}, {selectedPulse.country}</h3>
              </div>
              <button onClick={() => setSelectedPulse(null)} className="p-1 rounded-lg hover:bg-canvas">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-3 rounded-xl bg-canvas border border-hairline space-y-1">
              <div className="text-sm font-bold text-cobalt">{selectedPulse.bookTitle}</div>
              <div className="text-xs text-graphite">by {selectedPulse.author}</div>
            </div>
            <div className="grid grid-cols-2 gap-2 text-center">
              <div className="p-2.5 rounded-xl bg-canvas">
                <div className="text-lg font-bold text-cobalt">{selectedPulse.activeReaders}</div>
                <div className="text-[10px] text-graphite">Reading Now</div>
              </div>
              <div className="p-2.5 rounded-xl bg-canvas">
                <div className="text-lg font-bold text-cobalt">{selectedPulse.completedReaders}</div>
                <div className="text-[10px] text-graphite">Completed</div>
              </div>
            </div>
            {selectedPulse.clubName && (
              <p className="text-xs text-graphite"><strong>Club:</strong> {selectedPulse.clubName}</p>
            )}
            <p className="text-xs text-graphite leading-relaxed">{selectedPulse.note}</p>
            <p className="text-[10px] text-graphite border-t border-hairline pt-2">
              Privacy note: Precise real-time locations are never exposed. Live cross-user activity is shown here as an illustrative city-level preview until a shared backend is connected.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default WorldLiteraryAtlas;
