import React, { useState } from 'react';
import { CURATED_ADAPTATIONS } from '../data/literaryIntelligenceData';
import { Language } from '../types';
import { Clapperboard, Film, Tv, Users, Calendar, ArrowRightLeft, ShieldCheck } from 'lucide-react';

interface Props {
  initialBookTitle?: string;
  language?: Language;
  variant?: 'full' | 'embedded';
}

export const BookAdaptations: React.FC<Props> = ({ initialBookTitle }) => {
  const defaultIdx = initialBookTitle
    ? Math.max(0, CURATED_ADAPTATIONS.findIndex(a => a.bookTitle.toLowerCase().includes(initialBookTitle.toLowerCase())))
    : 0;
  const [selectedIdx, setSelectedIdx] = useState(defaultIdx);
  const entry = CURATED_ADAPTATIONS[selectedIdx] || CURATED_ADAPTATIONS[0];

  return (
    <div className="h-full overflow-y-auto space-y-6 animate-fadeIn pb-8">
      <div className="glass-panel rounded-3xl p-6 md:p-8 space-y-4">
        <div className="flex items-center gap-2 text-cobalt text-xs font-semibold uppercase tracking-[0.2em]">
          <Clapperboard className="w-4 h-4" /> Books & Cinema Universe
        </div>
        <h2 className="font-serif text-3xl md:text-4xl font-semibold text-ink">
          The Book vs. The Film
        </h2>
        <p className="text-sm text-graphite max-w-2xl">
          Trace how literary works evolved across cinema, television, and miniseries—comparing directors, screenplays, fidelity, and critical reception.
        </p>

        <div className="flex flex-wrap gap-2 pt-1">
          {CURATED_ADAPTATIONS.map((item, idx) => (
            <button
              key={item.bookTitle}
              onClick={() => setSelectedIdx(idx)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold border transition-all ${
                selectedIdx === idx
                  ? 'bg-cobalt text-white border-cobalt'
                  : 'bg-canvas text-graphite border-hairline hover:border-cobalt'
              }`}
            >
              {item.bookTitle}
            </button>
          ))}
        </div>
      </div>

      <div className="glass-panel rounded-3xl p-6 space-y-2">
        <div className="text-xs text-cobalt font-bold uppercase tracking-wider">Original Work · {entry.publishedYear}</div>
        <h3 className="font-serif text-3xl font-bold text-ink">{entry.bookTitle}</h3>
        <p className="text-sm text-graphite">by {entry.author}</p>
        <p className="text-sm text-ink leading-relaxed pt-1">{entry.summary}</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
        {entry.adaptations.map(adapt => (
          <div key={`${adapt.title}-${adapt.year}`} className="glass-panel rounded-3xl p-6 flex flex-col justify-between gap-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-cobalt">
                  {adapt.type === 'Movie' ? <Film className="w-3.5 h-3.5" /> : <Tv className="w-3.5 h-3.5" />}
                  {adapt.type}
                </span>
                <span className="inline-flex items-center gap-1 text-xs text-cobalt font-semibold">
                  <Calendar className="w-3.5 h-3.5" /> {adapt.year}
                </span>
              </div>

              <h4 className="font-serif text-2xl font-bold text-ink">{adapt.title}</h4>
              <p className="text-xs text-graphite"><strong>Director:</strong> {adapt.director} · <strong>Screenplay:</strong> {adapt.screenwriter}</p>
              <p className="text-xs text-graphite flex items-start gap-1.5">
                <Users className="w-3.5 h-3.5 text-cobalt mt-0.5 shrink-0" />
                <span><strong>Cast:</strong> {adapt.mainCast}</span>
              </p>

              <div className="p-3.5 rounded-2xl bg-canvas border border-hairline space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-cobalt flex items-center gap-1">
                  <ArrowRightLeft className="w-3 h-3" /> Book vs. Screen Differences
                </div>
                <p className="text-xs text-ink leading-relaxed">{adapt.keyDifferences}</p>
              </div>

              <p className="text-xs text-cobalt"><strong>Reception:</strong> {adapt.reception}</p>
            </div>

            <div className="flex items-center justify-between text-[10px] text-graphite pt-3 border-t border-hairline">
              <span>{adapt.platforms}</span>
              <span className="flex items-center gap-1"><ShieldCheck className="w-3 h-3 text-cobalt" /> Curated</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BookAdaptations;