import React, { useMemo, useState } from 'react';
import { DISCOVERY_COLLECTION, DiscoveryBook } from '../data/literaryIntelligenceData';
import { searchOpenLibrary, OpenLibraryBook } from '../services/openLibraryService';
import { Compass, Search, Shuffle, Globe, Sparkles, BookOpen, ExternalLink, Loader2 } from 'lucide-react';

interface Props {
  onOpenBook?: (title: string) => void;
  onExploreAtlas?: (city?: string) => void;
  initialQuery?: string;
}

const ALL_THEMES = ['All', 'Loneliness', 'Identity', 'Philosophy', 'Memory', 'Love', 'Time', 'Libraries', 'Morality'];

export const DiscoveryEngine: React.FC<Props> = ({ onOpenBook, initialQuery }) => {
  const [selectedTheme, setSelectedTheme] = useState('All');
  const [onlyForgotten, setOnlyForgotten] = useState(false);
  const [surpriseBook, setSurpriseBook] = useState<DiscoveryBook | null>(null);

  const [olQuery, setOlQuery] = useState('');
  const [olLoading, setOlLoading] = useState(false);
  const [olResults, setOlResults] = useState<OpenLibraryBook[]>([]);
  const [olError, setOlError] = useState<string | null>(null);
  const [olSearched, setOlSearched] = useState(false);

  const filtered = useMemo(() => {
    return DISCOVERY_COLLECTION.filter(book => {
      if (onlyForgotten && !book.isForgottenClassic) return false;
      if (selectedTheme === 'All') return true;
      return book.themes.some(t => t.toLowerCase() === selectedTheme.toLowerCase());
    });
  }, [selectedTheme, onlyForgotten]);

  const pickSurprise = () => {
    const pool = filtered.length > 0 ? filtered : DISCOVERY_COLLECTION;
    const pick = pool[Math.floor(Math.random() * pool.length)];
    setSurpriseBook(pick);
  };

  const runOpenLibrarySearch = async (q: string) => {
    if (!q.trim()) return;
    setOlLoading(true);
    setOlError(null);
    setOlSearched(true);
    const res = await searchOpenLibrary(q, 9);
    setOlResults(res.results);
    setOlError(res.error || null);
    setOlLoading(false);
  };

  const handleOpenLibrarySearch = (e: React.FormEvent) => {
    e.preventDefault();
    runOpenLibrarySearch(olQuery);
  };

  React.useEffect(() => {
    if (initialQuery && initialQuery.trim()) {
      setOlQuery(initialQuery);
      runOpenLibrarySearch(initialQuery);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialQuery]);

  return (
    <div className="h-full overflow-y-auto space-y-6 animate-fadeIn pb-8">
      {/* Live Open Library Search */}
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-cobalt text-xs font-semibold uppercase tracking-[0.22em]">
              <Compass className="w-4 h-4" /> Literary Discovery Engine
            </div>
            <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink mt-1">
              Discover Beyond Genres
            </h2>
            <p className="text-sm text-graphite mt-1 max-w-xl">
              Search millions of real editions via the open-access Open Library catalog, or traverse curated works connected by loneliness, memory, philosophy, and atmosphere.
            </p>
          </div>
          <button
            onClick={pickSurprise}
            className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-cobalt text-white font-bold text-sm hover:bg-cobalt-hover transition-colors shrink-0"
          >
            <Shuffle className="w-4 h-4" /> Surprise Me
          </button>
        </div>

        <form onSubmit={handleOpenLibrarySearch} className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-cobalt absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={olQuery}
              onChange={e => setOlQuery(e.target.value)}
              placeholder="Search any book, author, or subject on Open Library (e.g. Kierkegaard, Borges, Istanbul)..."
              className="w-full pl-11 pr-4 py-3 rounded-2xl bg-canvas border border-hairline text-sm text-ink placeholder:text-graphite/70 focus:outline-none focus:border-cobalt"
            />
          </div>
          <button
            type="submit"
            disabled={olLoading}
            className="px-6 py-3 rounded-2xl bg-canvas border border-hairline text-cobalt font-semibold text-sm hover:bg-cobalt/20 transition-colors flex items-center justify-center gap-2"
          >
            {olLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Globe className="w-4 h-4" />}
            Search Open Library
          </button>
        </form>

        {olError && (
          <div className="p-3 rounded-xl bg-amber-900/20 border border-amber-500/30 text-amber-200 text-xs">{olError}</div>
        )}

        {olSearched && !olLoading && olResults.length > 0 && (
          <div className="space-y-2 pt-2">
            <div className="text-xs text-cobalt font-semibold uppercase tracking-wider">
              Live Results · Open Library API ({olResults.length})
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
              {olResults.map(book => (
                <div key={book.key} className="p-4 rounded-2xl bg-canvas border border-hairline hover:border-cobalt flex gap-3 transition-all">
                  <div className="w-14 h-20 rounded-lg bg-canvas overflow-hidden shrink-0 flex items-center justify-center border border-hairline">
                    {book.coverUrl ? (
                      <img src={book.coverUrl} alt={book.title} className="w-full h-full object-cover" loading="lazy" />
                    ) : (
                      <BookOpen className="w-5 h-5 text-cobalt" />
                    )}
                  </div>
                  <div className="min-w-0 flex-1 flex flex-col justify-between">
                    <div>
                      <h4 className="font-serif text-base font-bold text-ink leading-tight line-clamp-2">{book.title}</h4>
                      <p className="text-xs text-graphite truncate mt-0.5">{book.author}</p>
                      {book.firstPublishYear && <p className="text-[11px] text-cobalt mt-0.5">{book.firstPublishYear}</p>}
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onOpenBook?.(book.title)}
                        className="text-[11px] font-semibold text-cobalt hover:underline"
                      >
                        Set Active
                      </button>
                      <a
                        href={book.openLibraryUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[11px] text-graphite hover:text-ink flex items-center gap-0.5 ml-auto"
                      >
                        Catalog <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {surpriseBook && (
          <div className="p-5 rounded-2xl bg-gradient-to-r from-canvas/15 to-canvas border border-hairline flex flex-col md:flex-row md:items-center justify-between gap-4 animate-popIn">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-widest text-cobalt flex items-center gap-1">
                <Sparkles className="w-3 h-3" /> Unexpected Discovery
              </div>
              <h3 className="font-serif text-2xl font-bold text-ink mt-1">{surpriseBook.title}</h3>
              <p className="text-xs text-graphite">{surpriseBook.author} · {surpriseBook.country} ({surpriseBook.year}) · {surpriseBook.atmosphere}</p>
              <p className="text-sm text-ink mt-2 max-w-2xl">{surpriseBook.summary}</p>
            </div>
            <button
              onClick={() => onOpenBook?.(surpriseBook.title)}
              className="px-4 py-2 rounded-xl bg-cobalt text-white font-bold text-xs whitespace-nowrap hover:bg-cobalt-hover"
            >
              Explore Book
            </button>
          </div>
        )}
      </div>

      {/* Theme & Atmosphere Explorer */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-1.5">
            {ALL_THEMES.map(theme => (
              <button
                key={theme}
                onClick={() => setSelectedTheme(theme)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                  selectedTheme === theme
                    ? 'bg-cobalt/20 border-cobalt text-cobalt'
                    : 'bg-canvas border-hairline text-graphite hover:border-cobalt'
                }`}
              >
                {theme}
              </button>
            ))}
          </div>
          <button
            onClick={() => setOnlyForgotten(v => !v)}
            className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
              onlyForgotten
                ? 'bg-cobalt/20 border-hairline text-cobalt'
                : 'bg-transparent border-hairline text-graphite hover:text-ink'
            }`}
          >
            Forgotten / Rediscovered Classics
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map(book => (
            <div key={book.id} className="glass-panel rounded-2xl p-5 flex flex-col justify-between gap-3 hover:border-cobalt transition-all">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] uppercase tracking-wider font-semibold">
                  <span className="text-cobalt">{book.country} · {book.year}</span>
                  {book.isForgottenClassic && (
                    <span className="px-2 py-0.5 rounded-full bg-cobalt/15 text-cobalt border border-hairline">Rediscovered</span>
                  )}
                </div>
                <h3 className="font-serif text-2xl font-bold text-ink mt-1.5 leading-tight">{book.title}</h3>
                <p className="text-xs text-graphite mt-0.5">{book.author} · {book.atmosphere}</p>
                <p className="text-sm text-graphite mt-2.5 leading-relaxed">{book.summary}</p>
              </div>
              <div className="space-y-2.5 pt-2 border-t border-hairline">
                <div className="flex flex-wrap gap-1">
                  {book.themes.map(t => (
                    <span key={t} className="px-2 py-0.5 rounded-md bg-canvas text-[10px] text-cobalt">{t}</span>
                  ))}
                </div>
                <button
                  onClick={() => onOpenBook?.(book.title)}
                  className="w-full py-2 rounded-xl bg-canvas border border-hairline text-cobalt text-xs font-semibold hover:bg-cobalt/20 transition-colors"
                >
                  Open in Atlas / Quiz / Salon
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default DiscoveryEngine;
