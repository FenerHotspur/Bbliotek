import React, { useEffect, useMemo, useState } from 'react';
import { ATLAS_LOCATIONS } from '../data/literaryAtlasData';
import { queryOverpassPlaces, OverpassPlace } from '../services/openLibraryService';
import { Language, PlaceType, VisitedLocation } from '../types';
import {
  Library as LibraryIcon, Bookmark, BookCopy, Landmark, MapPin, Navigation,
  ExternalLink, CheckCircle, Loader2, ShieldCheck, Globe
} from 'lucide-react';

interface Props {
  language: Language;
  onVisitLocation?: (location: VisitedLocation) => void;
}

const PILOT_CITIES = [
  { name: 'Copenhagen, Denmark', lat: 55.6761, lng: 12.5683, note: 'Pilot market · Det Kgl. Bibliotek & Hovedbibliotek' },
  { name: 'Aarhus, Denmark', lat: 56.1537, lng: 10.2139, note: 'Dokk1 waterfront library hub' },
  { name: 'Istanbul, Türkiye', lat: 41.0182, lng: 28.9784, note: 'Atatürk Kitaplığı & Sahaflar Çarşısı' },
  { name: 'Konya, Türkiye', lat: 37.8707, lng: 32.5050, note: 'Mevlana Museum & Tekke Library' },
  { name: 'London, UK', lat: 51.5299, lng: -0.1277, note: 'British Library & Marylebone bookshops' },
  { name: 'Paris, France', lat: 48.8590, lng: 2.3420, note: 'BnF Richelieu & Shakespeare and Company' },
  { name: 'Tokyo, Japan', lat: 35.6959, lng: 139.7576, note: 'Jinbocho Book Town' },
];

export const LibraryFinder: React.FC<Props> = ({ onVisitLocation }) => {
  const [activeType, setActiveType] = useState<PlaceType>('library');
  const [selectedCity, setSelectedCity] = useState(PILOT_CITIES[0]);
  const [radiusKm, setRadiusKm] = useState(4);
  const [livePlaces, setLivePlaces] = useState<OverpassPlace[]>([]);
  const [loading, setLoading] = useState(false);
  const [osmNote, setOsmNote] = useState<string | null>(null);
  const [checkedIn, setCheckedIn] = useState<Set<string>>(new Set());

  const loadForCoords = async (lat: number, lng: number, type: PlaceType, radKm: number) => {
    setLoading(true);
    setOsmNote(null);
    const osmType = type === 'setting' ? 'library' : type;
    const found = await queryOverpassPlaces(lat, lng, osmType, radKm * 1000);
    setLivePlaces(found);
    if (found.length === 0) {
      setOsmNote('Showing verified curated records below (OpenStreetMap Overpass returned no live matches or timed out).');
    }
    setLoading(false);
  };

  useEffect(() => {
    loadForCoords(selectedCity.lat, selectedCity.lng, activeType, radiusKm);
  }, [selectedCity, activeType, radiusKm]);

  const handleUseMyLocation = () => {
    if (!navigator.geolocation) {
      setOsmNote('Geolocation is not supported in this browser.');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => {
        setSelectedCity({ name: 'My Current Location', lat: pos.coords.latitude, lng: pos.coords.longitude, note: 'Live browser coordinates' });
      },
      () => {
        setLoading(false);
        setOsmNote('Location access was denied. Pick a city from the selector instead.');
      }
    );
  };

  const curatedFallback = useMemo(() => {
    const cityKey = selectedCity.name.split(',')[0].toLowerCase();
    const mappedCat = activeType === 'museum' ? 'archive' : activeType === 'secondhand' ? 'bookstore' : activeType;
    const inCity = ATLAS_LOCATIONS.filter(l => l.city.toLowerCase() === cityKey && (l.category === mappedCat || activeType === 'library' && l.category === 'library'));
    if (inCity.length > 0) return inCity;
    return ATLAS_LOCATIONS.filter(l => l.category === mappedCat).slice(0, 6);
  }, [selectedCity, activeType]);

  const handleCheckIn = (name: string, address: string) => {
    if (checkedIn.has(name)) return;
    setCheckedIn(prev => new Set(prev).add(name));
    onVisitLocation?.({
      id: `${Date.now()}`,
      name,
      type: activeType,
      date: new Date().toLocaleDateString(),
      address,
    });
  };

  const TypeTab = ({ type, icon: Icon, label }: { type: PlaceType; icon: any; label: string }) => (
    <button
      onClick={() => setActiveType(type)}
      className={`flex items-center gap-2 px-4 py-2 rounded-full text-xs font-semibold border transition-all whitespace-nowrap ${
        activeType === type
          ? 'bg-[#C9A45C] text-[#0A111F] border-[#C9A45C]'
          : 'bg-[#080E1A] text-[#F6F1E7]/75 border-[#F6F1E7]/15 hover:border-[#C9A45C]/50'
      }`}
    >
      <Icon className="w-3.5 h-3.5" /> {label}
    </button>
  );

  return (
    <div className="h-full overflow-y-auto space-y-5 animate-fadeIn pb-8">
      <div className="glass-panel rounded-3xl p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.2em]">
              <Globe className="w-3.5 h-3.5" /> Global Library Network · Denmark Pilot
            </div>
            <h2 className="font-serif text-3xl font-semibold text-[#F6F1E7] mt-1">Libraries, Bookshops & Archives</h2>
            <p className="text-xs text-[#F6F1E7]/65 mt-1">
              Powered by live OpenStreetMap Overpass queries and verified institutional records. We never fabricate opening hours or stock availability.
            </p>
          </div>
          <button
            onClick={handleUseMyLocation}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-[#131F36] border border-[#C9A45C]/45 text-[#E5CA8E] text-xs font-semibold hover:bg-[#C9A45C]/20 shrink-0"
          >
            <Navigation className="w-3.5 h-3.5" /> Near Me
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {PILOT_CITIES.map(city => (
            <button
              key={city.name}
              onClick={() => setSelectedCity(city)}
              className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all ${
                selectedCity.name === city.name
                  ? 'bg-[#C9A45C]/20 border-[#C9A45C] text-[#E5CA8E]'
                  : 'bg-[#080E1A] border-[#F6F1E7]/10 text-[#F6F1E7]/70 hover:border-[#C9A45C]/40'
              }`}
            >
              {city.name}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="flex gap-2 overflow-x-auto no-scrollbar">
            <TypeTab type="library" icon={LibraryIcon} label="Libraries" />
            <TypeTab type="bookstore" icon={Bookmark} label="Bookstores" />
            <TypeTab type="secondhand" icon={BookCopy} label="Secondhand / Sahaflar" />
            <TypeTab type="museum" icon={Landmark} label="Museums & Archives" />
          </div>
          <label className="flex items-center gap-2 text-xs text-[#F6F1E7]/70">
            Radius:
            <select
              value={radiusKm}
              onChange={e => setRadiusKm(Number(e.target.value))}
              className="bg-[#080E1A] border border-[#C9A45C]/30 rounded-lg px-2 py-1 text-[#E5CA8E] text-xs"
            >
              <option value={2}>2 km</option>
              <option value={4}>4 km</option>
              <option value={8}>8 km</option>
              <option value={15}>15 km</option>
            </select>
          </label>
        </div>
      </div>

      {loading && (
        <div className="glass-panel rounded-2xl p-8 flex items-center justify-center gap-3 text-[#E5CA8E] text-sm">
          <Loader2 className="w-5 h-5 animate-spin" /> Querying OpenStreetMap around {selectedCity.name}...
        </div>
      )}

      {!loading && osmNote && (
        <div className="p-3.5 rounded-2xl bg-[#131F36]/70 border border-[#C9A45C]/25 text-xs text-[#E5CA8E]/90">
          {osmNote}
        </div>
      )}

      {!loading && livePlaces.length > 0 && (
        <div className="space-y-3">
          <div className="flex items-center gap-2 text-xs font-semibold text-[#5EC2B7] uppercase tracking-wider px-1">
            <ShieldCheck className="w-3.5 h-3.5" /> Live OpenStreetMap Results ({livePlaces.length})
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {livePlaces.map(place => (
              <div key={place.id} className="glass-panel rounded-2xl p-5 space-y-2.5 hover:border-[#C9A45C]/50 transition-all">
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#F6F1E7]">{place.name}</h3>
                    <p className="text-xs text-[#F6F1E7]/65 flex items-center gap-1 mt-0.5">
                      <MapPin className="w-3 h-3 text-[#C9A45C]" /> {place.address}
                    </p>
                  </div>
                  {typeof place.distanceKm === 'number' && (
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-[#080E1A] text-[#E5CA8E] border border-[#C9A45C]/25 shrink-0">
                      {place.distanceKm.toFixed(1)} km
                    </span>
                  )}
                </div>
                {place.openingHours && (
                  <p className="text-xs text-[#5EC2B7]/90">Hours (OSM): {place.openingHours}</p>
                )}
                {place.wheelchair && (
                  <p className="text-[11px] text-[#F6F1E7]/60">Wheelchair access: {place.wheelchair}</p>
                )}
                <div className="flex flex-wrap gap-2 pt-2 border-t border-white/10">
                  <button
                    onClick={() => handleCheckIn(place.name, place.address)}
                    disabled={checkedIn.has(place.name)}
                    className="px-3 py-1.5 rounded-xl bg-[#C9A45C] text-[#0A111F] text-xs font-bold hover:bg-[#D8B66E] disabled:opacity-60 flex items-center gap-1"
                  >
                    <CheckCircle className="w-3 h-3" /> {checkedIn.has(place.name) ? 'Visited' : 'Check In'}
                  </button>
                  <a
                    href={`https://www.openstreetmap.org/?mlat=${place.lat}&mlon=${place.lon}#map=17/${place.lat}/${place.lon}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 rounded-xl border border-[#F6F1E7]/20 text-[#F6F1E7]/80 text-xs hover:border-[#C9A45C] flex items-center gap-1"
                  >
                    Map <ExternalLink className="w-3 h-3" />
                  </a>
                  {place.website && (
                    <a
                      href={place.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1.5 rounded-xl border border-[#C9A45C]/40 text-[#E5CA8E] text-xs hover:bg-[#C9A45C]/15 flex items-center gap-1"
                    >
                      Catalogue / Site <ExternalLink className="w-3 h-3" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Curated Verified Fallback / Highlight Directory */}
      <div className="space-y-3">
        <div className="text-xs font-semibold text-[#C9A45C] uppercase tracking-wider px-1">
          Verified Institutional Directory ({curatedFallback.length})
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {curatedFallback.map(loc => (
            <div key={loc.id} className="glass-panel rounded-2xl p-5 space-y-2.5">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-serif text-xl font-bold text-[#F6F1E7]">{loc.name}</h3>
                  <p className="text-xs text-[#C9A45C]">{loc.city}, {loc.country}</p>
                </div>
                <span className="text-[10px] uppercase tracking-wider px-2 py-0.5 rounded-full bg-[#5EC2B7]/15 text-[#5EC2B7] border border-[#5EC2B7]/30">Verified</span>
              </div>
              <p className="text-xs text-[#F6F1E7]/80 leading-relaxed">{loc.summary}</p>
              {loc.accessibility && <p className="text-[11px] text-[#5EC2B7]/90">{loc.accessibility}</p>}
              <div className="flex items-center justify-between pt-2 border-t border-white/10">
                <span className="text-[10px] text-[#F6F1E7]/45">Source: {loc.source}</span>
                {loc.website && (
                  <a href={loc.website} target="_blank" rel="noopener noreferrer" className="text-xs font-semibold text-[#E5CA8E] hover:underline flex items-center gap-1">
                    Official Catalogue <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LibraryFinder;