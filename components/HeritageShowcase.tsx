import React, { useState } from 'react';
import { HERITAGE_ENTRIES } from '../data/literaryIntelligenceData';
import { Heart, Feather, Library, BookOpen, Languages, ShieldCheck } from 'lucide-react';

const LABELS = {
  all: 'All Stories',
  forgotten_author: 'Rediscovered Authors',
  translator: 'Translators',
  independent_shop: 'Independent Booksellers',
  small_library: 'Small Libraries',
  endangered_tradition: 'Preserved Traditions',
} as const;

export const HeritageShowcase: React.FC = () => {
  const [filter, setFilter] = useState<keyof typeof LABELS>('all');

  const items = filter === 'all' ? HERITAGE_ENTRIES : HERITAGE_ENTRIES.filter(e => e.category === filter);

  const getIcon = (cat: string) => {
    switch (cat) {
      case 'translator': return <Languages className="w-4 h-4 text-[#5EC2B7]" />;
      case 'small_library': return <Library className="w-4 h-4 text-[#8FA6C8]" />;
      case 'independent_shop': return <BookOpen className="w-4 h-4 text-[#D8B66E]" />;
      default: return <Feather className="w-4 h-4 text-[#C9A45C]" />;
    }
  };

  return (
    <div className="h-full overflow-y-auto space-y-6 animate-fadeIn pb-8">
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-3">
        <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.22em]">
          <Heart className="w-4 h-4" /> Global Literary Heritage
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#F6F1E7]">
          The Human Side of Literature
        </h2>
        <p className="text-sm md:text-base text-[#F6F1E7]/75 max-w-2xl leading-relaxed">
          Books endure because people carry them across borders, translate them by lamplight, shelve them in tiny island libraries, and rescue forgotten pages from disappearing.
        </p>

        <div className="flex flex-wrap gap-1.5 pt-2">
          {(Object.keys(LABELS) as (keyof typeof LABELS)[]).map(key => (
            <button
              key={key}
              onClick={() => setFilter(key)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium border transition-all ${
                filter === key
                  ? 'bg-[#C9A45C]/20 border-[#C9A45C] text-[#E5CA8E]'
                  : 'bg-[#080E1A] border-[#F6F1E7]/10 text-[#F6F1E7]/70 hover:border-[#C9A45C]/40'
              }`}
            >
              {LABELS[key]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {items.map(entry => (
          <article key={entry.id} className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4 hover:border-[#C9A45C]/45 transition-all">
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#E5CA8E]">
                  {getIcon(entry.category)}
                  {LABELS[entry.category]}
                </span>
                <span className="text-[11px] text-[#F6F1E7]/50">{entry.era}</span>
              </div>
              <h3 className="font-serif text-2xl font-bold text-[#F6F1E7] leading-tight">{entry.name}</h3>
              <p className="text-xs font-medium text-[#C9A45C]">{entry.title} · {entry.region}</p>
              <p className="text-sm text-[#F6F1E7]/80 leading-relaxed">{entry.story}</p>
              {entry.notableWork && (
                <div className="text-xs text-[#F6F1E7]/70 bg-[#080E1A] border border-white/10 rounded-xl px-3 py-2">
                  <strong className="text-[#E5CA8E]">Notable:</strong> {entry.notableWork}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between text-[10px] text-[#F6F1E7]/45 pt-2 border-t border-white/10">
              <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-[#5EC2B7]" /> {entry.source}</span>
              <span className="uppercase tracking-wider">Verified</span>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default HeritageShowcase;
