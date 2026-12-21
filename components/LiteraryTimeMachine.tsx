import React, { useState } from 'react';
import { LITERARY_TIMELINE } from '../data/literaryTimelineData';
import { Clock, MapPin, BookOpen, History, Sparkles, ArrowRight } from 'lucide-react';

interface Props {
  onExploreLocation?: (coords: { lat: number; lng: number; zoom?: number }, city: string) => void;
  onOpenBook?: (title: string) => void;
}

export const LiteraryTimeMachine: React.FC<Props> = ({ onExploreLocation, onOpenBook }) => {
  const [selectedEraId, setSelectedEraId] = useState(LITERARY_TIMELINE[5].id); // Start on Realism
  const era = LITERARY_TIMELINE.find(e => e.id === selectedEraId) || LITERARY_TIMELINE[0];

  return (
    <div className="h-full overflow-y-auto space-y-6 animate-fadeIn pb-8">
      <div className="glass-panel rounded-3xl p-6 md:p-8 relative overflow-hidden">
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-cobalt/10 blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-cobalt text-xs font-semibold uppercase tracking-[0.22em]">
          <Clock className="w-4 h-4" /> Literary Time Machine
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-semibold text-ink mt-2">
          Travel Through Centuries of Storytelling
        </h2>
        <p className="text-sm md:text-base text-graphite max-w-2xl mt-2 leading-relaxed">
          Move across literary movements, historical turning points, and publication eras—then jump directly to the real cities and shelves where those books were born.
        </p>

        {/* Horizontal Era Track */}
        <div className="mt-7 flex gap-2 overflow-x-auto no-scrollbar pb-2">
          {LITERARY_TIMELINE.map(item => {
            const active = item.id === era.id;
            return (
              <button
                key={item.id}
                onClick={() => setSelectedEraId(item.id)}
                className={`px-4 py-3 rounded-2xl border text-left transition-all shrink-0 min-w-[155px] ${
                  active
                    ? 'bg-cobalt/20 border-cobalt shadow-gold'
                    : 'bg-canvas border-hairline hover:border-cobalt'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: item.color }}>
                  {item.span}
                </div>
                <div className="font-serif text-lg font-semibold text-ink mt-0.5 leading-snug">
                  {item.label}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Era Deep Dive */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em]" style={{ color: era.color }}>{era.span}</span>
                <h3 className="font-serif text-3xl font-bold text-ink mt-1">{era.label}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {era.movements.map(m => (
                  <span key={m} className="px-2.5 py-1 rounded-full text-xs bg-canvas border border-hairline text-cobalt">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-sm md:text-base text-ink leading-relaxed">{era.summary}</p>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-cobalt text-xs font-bold uppercase tracking-[0.2em]">
              <BookOpen className="w-4 h-4" /> Key Works & Map Coordinates
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {era.keyWorks.map(work => (
                <div key={work.title} className="p-4 rounded-2xl bg-canvas border border-hairline hover:border-cobalt transition-all flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-cobalt">
                      {work.year < 0 ? `${Math.abs(work.year)} BCE` : work.year}
                    </div>
                    <h4 className="font-serif text-xl font-bold text-ink mt-0.5">{work.title}</h4>
                    <p className="text-xs text-graphite mt-0.5">{work.author} · {work.city}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onExploreLocation?.({ lat: work.lat, lng: work.lng, zoom: 12 }, work.city)}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-cobalt/15 border border-hairline text-cobalt text-xs font-semibold hover:bg-cobalt/25 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" /> Open on Atlas
                    </button>
                    <button
                      onClick={() => onOpenBook?.(work.title)}
                      className="p-1.5 rounded-xl border border-hairline text-graphite hover:text-cobalt hover:border-cobalt"
                      title="Explore work"
                    >
                      <ArrowRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-cobalt text-xs font-bold uppercase tracking-[0.2em]">
              <History className="w-4 h-4" /> Historical Context
            </div>
            <div className="space-y-3">
              {era.historicalEvents.map(ev => (
                <div key={ev.event} className="border-l-2 border-hairline pl-3.5 py-0.5">
                  <div className="text-xs font-bold text-cobalt">
                    {ev.year < 0 ? `${Math.abs(ev.year)} BCE` : ev.year}
                  </div>
                  <p className="text-sm text-graphite leading-snug mt-0.5">{ev.event}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-cobalt text-xs font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-4 h-4" /> Cultural Shifts
            </div>
            <ul className="space-y-2">
              {era.culturalShifts.map(shift => (
                <li key={shift} className="text-sm text-graphite flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-cobalt mt-2 shrink-0" />
                  <span>{shift}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LiteraryTimeMachine;
