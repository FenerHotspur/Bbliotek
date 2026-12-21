import React, { useEffect, useState } from 'react';
import { getBookReviews, ReviewMode } from '../services/geminiService';
import { ReviewResult, Language } from '../types';
import { translations } from '../translations';
import { Search, Star, ExternalLink, Quote, Newspaper, Book, Archive, Sparkles, KeyRound } from 'lucide-react';
import { hasApiKey } from '../services/aiClient';

interface Props {
  initialBookTitle: string;
  language: Language;
}

const BookReviews: React.FC<Props> = ({ initialBookTitle, language }) => {
  const [bookTitle, setBookTitle] = useState(initialBookTitle);
  const [searchedTitle, setSearchedTitle] = useState(initialBookTitle);
  const [result, setResult] = useState<ReviewResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<ReviewMode>('recent');
  const [failed, setFailed] = useState(false);
  const mt = ({
    en: { recent: 'Recent reviews', archive: 'Old newspaper reviews', archiveHint: 'How the press received the book when it first came out.', search: 'Search', needKey: 'Review search uses Gemini. Add your own API key in Settings to look up reviews — nothing is fetched without it.', failed: 'Reviews could not be loaded right now. Please try again later.', empty: 'Enter a book title to find reviews.' },
    tr: { recent: 'Güncel eleştiriler', archive: 'Eski gazete eleştirileri', archiveHint: 'Kitap ilk çıktığında basın onu nasıl karşıladı.', search: 'Ara', needKey: 'Eleştiri araması Gemini kullanır. Eleştirileri görmek için Ayarlar’dan kendi API anahtarınızı ekleyin — anahtar olmadan hiçbir istek gönderilmez.', failed: 'Eleştiriler şu anda yüklenemedi. Lütfen daha sonra tekrar deneyin.', empty: 'Eleştirileri bulmak için bir kitap adı yazın.' },
    da: { recent: 'Nye anmeldelser', archive: 'Gamle avisanmeldelser', archiveHint: 'Hvordan pressen tog imod bogen, da den udkom.', search: 'Søg', needKey: 'Anmeldelsessøgning bruger Gemini. Tilføj din egen API-nøgle under Indstillinger for at finde anmeldelser — intet hentes uden den.', failed: 'Anmeldelserne kunne ikke indlæses lige nu. Prøv igen senere.', empty: 'Skriv en bogtitel for at finde anmeldelser.' },
  } as any)[language] || { recent: 'Recent', archive: 'Archive', archiveHint: '' };

  const t = translations[language]?.reviews || translations['en'].reviews;

  const performSearch = async (title: string, m: ReviewMode = mode) => {
    if (!title.trim()) return;
    setLoading(true);
    setSearchedTitle(title);
    setFailed(false);
    if (!hasApiKey()) { setResult(null); setLoading(false); return; }
    const data = await getBookReviews(title, language, m);
    setResult(data);
    setFailed(!data);
    setLoading(false);
  };

  useEffect(() => {
    if (initialBookTitle) {
        performSearch(initialBookTitle);
    }
  }, [initialBookTitle]);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    performSearch(bookTitle);
  };

  const renderStars = (ratingStr: string) => {
    if (ratingStr === 'N/A' || !ratingStr) return <span className="text-xs font-medium text-ivory-100/50">N/A</span>;
    
    const match = ratingStr.match(/(\d+(\.\d+)?)/);
    if (!match) return <span className="text-xs font-medium text-ivory-100/50">{ratingStr}</span>;

    const rating = parseFloat(match[0]);
    const stars = [];
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 >= 0.5;

    for (let i = 0; i < 5; i++) {
        if (i < fullStars) {
            stars.push(<Star key={i} className="w-3 h-3 text-gold-400 fill-gold-400" />);
        } else if (i === fullStars && hasHalf) {
             stars.push(<Star key={i} className="w-3 h-3 text-gold-400/50 fill-gold-400/50" />);
        } else {
            stars.push(<Star key={i} className="w-3 h-3 text-ivory-100/20" />);
        }
    }
    return <div className="flex">{stars}</div>;
  };

  return (
    <div className="glass-panel rounded-3xl h-full flex flex-col overflow-hidden">
      <div className="p-6 border-b border-gold-500/15 z-10">
        <div className="flex flex-col gap-4">
            <div>
                <h2 className="text-3xl font-serif font-semibold text-ivory-100">{t.title}</h2>
                <p className="text-ivory-100/60 text-sm">
                    {t.subtitle} <span className="font-semibold text-gold-400">{searchedTitle || "..."}</span>.
                </p>
            </div>
            
            <div className="flex gap-2 flex-wrap">
                {(['recent', 'archive'] as ReviewMode[]).map(m => (
                    <button key={m} type="button" onClick={() => { setMode(m); if (searchedTitle) performSearch(searchedTitle, m); }}
                        className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold transition-all ${mode === m ? 'bg-gold-500 text-white shadow-gold' : 'bg-midnight-950/70 border border-ivory-100/10 text-ivory-100/70 hover:border-gold-500/50 hover:text-gold-300'}`}>
                        {m === 'recent' ? <Sparkles className="w-4 h-4" /> : <Archive className="w-4 h-4" />} {mt[m]}
                    </button>
                ))}
            </div>
            {mode === 'archive' && <p className="text-xs text-ivory-100/50 -mt-2">{mt.archiveHint}</p>}
            <form onSubmit={handleSearch} className="relative">
                <Search className="absolute left-4 top-3.5 h-5 w-5 text-gold-500/70" />
                <input
                    type="text"
                    value={bookTitle}
                    onChange={(e) => setBookTitle(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-12 pr-24 py-3 bg-midnight-950 border border-gold-500/25 rounded-xl focus:border-gold-500 focus:ring-4 focus:ring-gold-500/10 outline-none transition-all placeholder:text-ivory-100/40 font-medium text-ivory-100"
                />
                <button 
                    type="submit" 
                    disabled={loading || !bookTitle}
                    className="absolute right-2 top-2 bg-gold-500 text-white px-5 py-1.5 rounded-lg text-sm font-bold hover:bg-gold-400 disabled:opacity-50 transition-colors flex items-center gap-2"
                >
                    {loading ? <div className="w-4 h-4 border-2 border-ink/30 border-t-ink rounded-full animate-spin"></div> : mt.search}
                </button>
            </form>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-6">
        {loading && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="bg-midnight-850 p-6 rounded-2xl border border-ivory-100/10 animate-pulse">
                        <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 bg-midnight-700 rounded-lg"></div>
                                <div className="space-y-1">
                                    <div className="h-4 bg-midnight-700 rounded w-24"></div>
                                    <div className="h-3 bg-midnight-700 rounded w-16"></div>
                                </div>
                            </div>
                            <div className="w-16 h-6 bg-midnight-700 rounded-lg"></div>
                        </div>
                    </div>
                ))}
            </div>
        )}

        {!loading && !result && !searchedTitle && (
             <div className="flex flex-col items-center justify-center h-64 text-center text-ivory-100/50 gap-3">
                <Book className="w-12 h-12 text-gold-500/40" />
                <p>{mt.empty}</p>
             </div>
        )}

        {!loading && !result && searchedTitle && !hasApiKey() && (
             <div className="max-w-lg mx-auto mt-10 flex flex-col items-center text-center gap-3 p-6 rounded-2xl border border-gold-500/25 bg-midnight-950/60">
                <KeyRound className="w-8 h-8 text-gold-400" />
                <p className="text-sm text-ivory-100/75 leading-relaxed">{mt.needKey}</p>
             </div>
        )}

        {!loading && !result && failed && hasApiKey() && (
             <div className="text-center py-20 text-ivory-100/60 flex flex-col items-center">
                <Search className="w-10 h-10 mb-3 opacity-30" />
                <p>{mt.failed}</p>
             </div>
        )}

        {!loading && result && result.reviews.length === 0 && (
             <div className="text-center py-20 text-ivory-100/60 flex flex-col items-center">
                <Search className="w-10 h-10 mb-3 opacity-20" />
                <p>{t.noReviews}</p>
             </div>
        )}

        {!loading && result && (
            <div className="space-y-6 animate-fadeIn">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {result.reviews.map((review, idx) => (
                        <div key={idx} className="bg-midnight-850 p-6 rounded-2xl border border-ivory-100/10 hover:border-gold-500/40 transition-all duration-300 flex flex-col group">
                            <div className="flex justify-between items-start mb-4">
                                <div className="flex items-center gap-3">
                                    <div className="bg-midnight-700 p-2 rounded-lg transition-colors">
                                        <Newspaper className="w-4 h-4 text-gold-400" />
                                    </div>
                                    <div>
                                        <h3 className="font-bold text-ivory-100 text-sm leading-tight">{review.source}</h3>
                                        <span className="text-xs text-ivory-100/50 font-medium font-mono mt-0.5 block">{review.date}</span>
                                    </div>
                                </div>
                                <div className="flex flex-col items-end bg-gold-500/10 px-2 py-1 rounded-lg border border-gold-500/25">
                                    {renderStars(review.rating)}
                                    <span className="text-[10px] text-gold-300 font-bold mt-0.5">{review.rating !== 'N/A' ? review.rating : ''}</span>
                                </div>
                            </div>
                            
                            <div className="relative flex-grow">
                                <Quote className="absolute -left-1 -top-2 w-6 h-6 text-gold-500/25 transform -scale-x-100" />
                                <p className="text-ivory-100/80 text-sm leading-relaxed pl-4 italic font-serif">
                                    {review.snippet}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                {result.groundingLinks.length > 0 && (
                    <div className="mt-8 pt-6 border-t border-ivory-100/10">
                        <h4 className="text-xs font-bold text-ivory-100/50 uppercase tracking-wider mb-3 flex items-center gap-2">
                            <div className="w-1.5 h-1.5 rounded-full bg-green-500 shadow-[0_0_5px_rgba(34,197,94,0.5)]"></div>
                            {t.sources}
                        </h4>
                        <div className="flex flex-wrap gap-2">
                            {result.groundingLinks.map((link, idx) => (
                                <a 
                                    key={idx} 
                                    href={link.uri} 
                                    target="_blank" 
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-1.5 px-3 py-1.5 bg-midnight-950 border border-ivory-100/15 rounded-full text-xs font-medium text-ivory-100/75 hover:text-gold-300 hover:border-gold-500/50 transition-colors group"
                                >
                                    <ExternalLink className="w-3 h-3 shrink-0 group-hover:scale-110 transition-transform" />
                                    <span className="truncate max-w-[200px]">{link.title}</span>
                                </a>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        )}
      </div>
    </div>
  );
};

export default BookReviews;