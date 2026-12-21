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
        <div className="absolute -right-16 -top-16 w-64 h-64 rounded-full bg-[#C9A45C]/10 blur-3xl pointer-events-none" />
        <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.22em]">
          <Clock className="w-4 h-4" /> Literary Time Machine
        </div>
        <h2 className="font-serif text-3xl md:text-5xl font-semibold text-[#F6F1E7] mt-2">
          Travel Through Centuries of Storytelling
        </h2>
        <p className="text-sm md:text-base text-[#F6F1E7]/75 max-w-2xl mt-2 leading-relaxed">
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
                    ? 'bg-[#C9A45C]/20 border-[#C9A45C] shadow-gold'
                    : 'bg-[#080E1A]/80 border-[#F6F1E7]/10 hover:border-[#C9A45C]/45'
                }`}
              >
                <div className="text-[10px] font-bold uppercase tracking-wider" style={{ color: item.color }}>
                  {item.span}
                </div>
                <div className="font-serif text-lg font-semibold text-[#F6F1E7] mt-0.5 leading-snug">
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
                <h3 className="font-serif text-3xl font-bold text-[#F6F1E7] mt-1">{era.label}</h3>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {era.movements.map(m => (
                  <span key={m} className="px-2.5 py-1 rounded-full text-xs bg-[#080E1A] border border-[#C9A45C]/25 text-[#E5CA8E]">
                    {m}
                  </span>
                ))}
              </div>
            </div>
            <p className="text-sm md:text-base text-[#F6F1E7]/85 leading-relaxed">{era.summary}</p>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-4">
            <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-bold uppercase tracking-[0.2em]">
              <BookOpen className="w-4 h-4" /> Key Works & Map Coordinates
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {era.keyWorks.map(work => (
                <div key={work.title} className="p-4 rounded-2xl bg-[#080E1A]/90 border border-[#F6F1E7]/10 hover:border-[#C9A45C]/50 transition-all flex flex-col justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold text-[#C9A45C]">
                      {work.year < 0 ? `${Math.abs(work.year)} BCE` : work.year}
                    </div>
                    <h4 className="font-serif text-xl font-bold text-[#F6F1E7] mt-0.5">{work.title}</h4>
                    <p className="text-xs text-[#F6F1E7]/70 mt-0.5">{work.author} · {work.city}</p>
                  </div>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => onExploreLocation?.({ lat: work.lat, lng: work.lng, zoom: 12 }, work.city)}
                      className="flex-1 flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#C9A45C]/15 border border-[#C9A45C]/40 text-[#E5CA8E] text-xs font-semibold hover:bg-[#C9A45C]/25 transition-colors"
                    >
                      <MapPin className="w-3.5 h-3.5" /> Open on Atlas
                    </button>
                    <button
                      onClick={() => onOpenBook?.(work.title)}
                      className="p-1.5 rounded-xl border border-[#F6F1E7]/15 text-[#F6F1E7]/75 hover:text-[#E5CA8E] hover:border-[#C9A45C]/40"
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
            <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-bold uppercase tracking-[0.2em]">
              <History className="w-4 h-4" /> Historical Context
            </div>
            <div className="space-y-3">
              {era.historicalEvents.map(ev => (
                <div key={ev.event} className="border-l-2 border-[#C9A45C]/50 pl-3.5 py-0.5">
                  <div className="text-xs font-bold text-[#E5CA8E]">
                    {ev.year < 0 ? `${Math.abs(ev.year)} BCE` : ev.year}
                  </div>
                  <p className="text-sm text-[#F6F1E7]/80 leading-snug mt-0.5">{ev.event}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="glass-panel rounded-3xl p-6 space-y-3">
            <div className="flex items-center gap-2 text-[#5EC2B7] text-xs font-bold uppercase tracking-[0.2em]">
              <Sparkles className="w-4 h-4" /> Cultural Shifts
            </div>
            <ul className="space-y-2">
              {era.culturalShifts.map(shift => (
                <li key={shift} className="text-sm text-[#F6F1E7]/80 flex items-start gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#5EC2B7] mt-2 shrink-0" />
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
