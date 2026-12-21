export interface OpenLibraryBook {
  key: string;
  title: string;
  author: string;
  firstPublishYear?: number;
  coverUrl?: string;
  subjects: string[];
  languages: string[];
  editionCount?: number;
  openLibraryUrl: string;
}

const cache = new Map<string, OpenLibraryBook[]>();

export async function searchOpenLibrary(query: string, limit = 12): Promise<{ results: OpenLibraryBook[]; fromCache?: boolean; error?: string }> {
  const cleaned = query.trim();
  if (!cleaned) return { results: [] };

  const cacheKey = `${cleaned.toLowerCase()}:${limit}`;
  if (cache.has(cacheKey)) {
    return { results: cache.get(cacheKey)!, fromCache: true };
  }

  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 8000);
    const url = `https://openlibrary.org/search.json?q=${encodeURIComponent(cleaned)}&limit=${limit}&fields=key,title,author_name,first_publish_year,cover_i,subject,language,edition_count`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timeout);

    if (!res.ok) {
      throw new Error(`Open Library responded with ${res.status}`);
    }

    const data = await res.json();
    const results: OpenLibraryBook[] = (data.docs || []).map((doc: any) => ({
      key: doc.key || `${doc.title}-${doc.first_publish_year || ''}`,
      title: doc.title || 'Untitled Work',
      author: Array.isArray(doc.author_name) && doc.author_name.length > 0 ? doc.author_name.slice(0, 2).join(', ') : 'Unknown Author',
      firstPublishYear: doc.first_publish_year,
      coverUrl: doc.cover_i ? `https://covers.openlibrary.org/b/id/${doc.cover_i}-M.jpg` : undefined,
      subjects: Array.isArray(doc.subject) ? doc.subject.slice(0, 4) : [],
      languages: Array.isArray(doc.language) ? doc.language.slice(0, 3) : [],
      editionCount: doc.edition_count,
      openLibraryUrl: doc.key ? `https://openlibrary.org${doc.key}` : `https://openlibrary.org/search?q=${encodeURIComponent(doc.title || '')}`
    }));

    cache.set(cacheKey, results);
    return { results };
  } catch (err: any) {
    return {
      results: [],
      error: err?.name === 'AbortError' ? 'Open Library request timed out. Showing local catalog instead.' : 'Could not reach Open Library right now. Check your connection or explore our curated collection.'
    };
  }
}

export interface OverpassPlace {
  id: number;
  name: string;
  address: string;
  lat: number;
  lon: number;
  openingHours?: string;
  website?: string;
  wheelchair?: string;
  phone?: string;
  distanceKm?: number;
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const dLat = ((lat2 - lat1) * Math.PI) / 180;
  const dLon = ((lon2 - lon1) * Math.PI) / 180;
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos((lat1 * Math.PI) / 180) * Math.cos((lat2 * Math.PI) / 180) *
    Math.sin(dLon / 2) * Math.sin(dLon / 2);
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export async function queryOverpassPlaces(
  lat: number,
  lon: number,
  type: 'library' | 'bookstore' | 'secondhand' | 'museum',
  radiusMeters = 4000
): Promise<OverpassPlace[]> {
  let tagFilter = '["amenity"="library"]';
  if (type === 'bookstore') tagFilter = '["shop"="books"]';
  else if (type === 'secondhand') tagFilter = '["shop"="books"]["second_hand"~"yes|only"]';
  else if (type === 'museum') tagFilter = '["tourism"="museum"]';

  const query = `[out:json][timeout:10];(node${tagFilter}(around:${radiusMeters},${lat},${lon});way${tagFilter}(around:${radiusMeters},${lat},${lon}););out center 25;`;
  try {
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 9000);
    const res = await fetch('https://overpass-api.de/api/interpreter', {
      method: 'POST',
      body: `data=${encodeURIComponent(query)}`,
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      signal: controller.signal
    });
    clearTimeout(timeout);
    if (!res.ok) return [];
    const data = await res.json();
    const elements = (data.elements || []).filter((el: any) => el.tags && el.tags.name);
    return elements
      .map((el: any) => {
        const elLat = el.lat ?? el.center?.lat;
        const elLon = el.lon ?? el.center?.lon;
        if (typeof elLat !== 'number' || typeof elLon !== 'number') return null;
        const t = el.tags || {};
        const addrParts = [t['addr:street'], t['addr:housenumber'], t['addr:postcode'], t['addr:city']].filter(Boolean);
        return {
          id: el.id,
          name: t.name,
          address: addrParts.join(' ') || `${elLat.toFixed(4)}, ${elLon.toFixed(4)}`,
          lat: elLat,
          lon: elLon,
          openingHours: t.opening_hours,
          website: t.website || t['contact:website'],
          wheelchair: t.wheelchair,
          phone: t.phone || t['contact:phone'],
          distanceKm: haversineKm(lat, lon, elLat, elLon)
        };
      })
      .filter(Boolean)
      .sort((a: OverpassPlace, b: OverpassPlace) => (a.distanceKm ?? 0) - (b.distanceKm ?? 0));
  } catch {
    return [];
  }
}
