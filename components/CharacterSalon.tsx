import React, { useEffect, useRef, useState } from 'react';
import { PUBLIC_DOMAIN_CHARACTERS, CharacterProfile } from '../data/literaryIntelligenceData';
import { hasApiKey, getAI } from '../services/aiClient';
import { Language } from '../types';
import { Feather, Send, Sparkles, ShieldAlert, BookOpen, ArrowLeft } from 'lucide-react';

interface Props {
  booksRead: string[];
  onNavigateToChallenge: () => void;
  language: Language;
}

interface ChatMessage {
  role: 'user' | 'character';
  text: string;
  sourceLabel: string;
}

export const CharacterSalon: React.FC<Props> = () => {
  const [selected, setSelected] = useState<CharacterProfile>(PUBLIC_DOMAIN_CHARACTERS[0]);
  const [mode, setMode] = useState<string>(PUBLIC_DOMAIN_CHARACTERS[0].modes[0]);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: 'character',
      text: PUBLIC_DOMAIN_CHARACTERS[0].greeting,
      sourceLabel: 'Grounded AI interpretation · Public-domain canon',
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const selectCharacter = (char: CharacterProfile) => {
    setSelected(char);
    setMode(char.modes[0]);
    setMessages([
      {
        role: 'character',
        text: char.greeting,
        sourceLabel: 'Grounded AI interpretation · Public-domain canon',
      }
    ]);
  };

  const generateGroundedReply = async (userText: string): Promise<{ text: string; sourceLabel: string }> => {
    if (hasApiKey()) {
      try {
        const ai = getAI();
        const prompt = `You are ${selected.name} from "${selected.bookTitle}" by ${selected.author} (${selected.year}, public domain).
Personality: ${selected.personality}
Conversation mode: ${mode}.
Stay strictly faithful to the novel's period, voice, and themes. Never claim your words are verbatim quotes from the book. Keep your reply under 90 words.
Reader says: "${userText}"`;
        const resp = await ai.models.generateContent({ model: 'gemini-2.5-flash', contents: prompt });
        const text = resp.text?.trim();
        if (text) return { text, sourceLabel: 'Live Gemini AI interpretation · Not verbatim text' };
      } catch {
        // Gracefully fall back to curated grounded response
      }
    }

    const pool = selected.responses[mode] || selected.responses.default || ['Tell me more about what troubles you.'];
    const pick = pool[Math.floor(Math.random() * pool.length)];
    return {
      text: pick,
      sourceLabel: 'Curated offline interpretation · Not verbatim text',
    };
  };

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || isTyping) return;
    const text = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text, sourceLabel: 'Reader' }]);
    setIsTyping(true);
    const reply = await generateGroundedReply(text);
    setMessages(prev => [...prev, { role: 'character', text: reply.text, sourceLabel: reply.sourceLabel }]);
    setIsTyping(false);
  };

  return (
    <div className="h-full flex flex-col lg:flex-row gap-5 animate-fadeIn overflow-hidden">
      {/* Left: Character Selector + Profile Dossier */}
      <div className="lg:w-96 flex flex-col gap-4 overflow-y-auto shrink-0 pr-1">
        <div className="glass-panel rounded-3xl p-5 space-y-3">
          <div className="flex items-center gap-2 text-[#C9A45C] text-xs font-semibold uppercase tracking-[0.2em]">
            <Feather className="w-3.5 h-3.5" /> Talk to Literary Characters
          </div>
          <p className="text-xs text-[#F6F1E7]/70 leading-relaxed">
            Public-domain character conversations grounded in canonical works. Every exchange is clearly labeled as AI interpretation—never presented as original book dialogue.
          </p>
          <div className="grid grid-cols-1 gap-2">
            {PUBLIC_DOMAIN_CHARACTERS.map(char => (
              <button
                key={char.id}
                onClick={() => selectCharacter(char)}
                className={`p-3 rounded-2xl text-left border transition-all ${
                  selected.id === char.id
                    ? 'bg-[#C9A45C]/20 border-[#C9A45C]'
                    : 'bg-[#080E1A] border-[#F6F1E7]/10 hover:border-[#C9A45C]/45'
                }`}
              >
                <div className="font-serif text-lg font-bold text-[#F6F1E7] leading-tight">{char.name}</div>
                <div className="text-[11px] text-[#C9A45C]">{char.bookTitle} · {char.author}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="glass-panel rounded-3xl p-5 space-y-3 text-xs">
          <div className="flex items-center justify-between">
            <span className="font-bold uppercase tracking-wider text-[#E5CA8E] flex items-center gap-1.5">
              <BookOpen className="w-3.5 h-3.5" /> Character Dossier
            </span>
            <span className="px-2 py-0.5 rounded-full bg-[#5EC2B7]/15 text-[#5EC2B7] border border-[#5EC2B7]/30 text-[10px]">
              Public Domain
            </span>
          </div>
          <p className="text-[#F6F1E7]/80"><strong>Role:</strong> {selected.role}</p>
          <p className="text-[#F6F1E7]/80"><strong>Personality:</strong> {selected.personality}</p>
          <p className="text-[#F6F1E7]/80"><strong>Motivations:</strong> {selected.motivations}</p>
          <p className="text-[#F6F1E7]/80"><strong>Relationships:</strong> {selected.relationships}</p>
          <div className="pt-2 border-t border-white/10">
            <div className="font-bold text-[#C9A45C] mb-1">Canonical Facts</div>
            <ul className="space-y-1 text-[#F6F1E7]/70">
              {selected.canonicalFacts.map(f => (
                <li key={f} className="flex items-start gap-1.5">
                  <span className="text-[#C9A45C]">•</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Right: Conversation Salon */}
      <div className="flex-1 glass-panel rounded-3xl flex flex-col overflow-hidden min-h-[420px]">
        <div className="p-4 md:p-5 border-b border-[#C9A45C]/15 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="font-serif text-2xl font-bold text-[#F6F1E7]">{selected.name}</h3>
            <p className="text-xs text-[#F6F1E7]/60">{selected.bookTitle} ({selected.year}) · {selected.city}</p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {selected.modes.map(m => (
              <button
                key={m}
                onClick={() => setMode(m)}
                className={`px-3 py-1 rounded-full text-xs font-medium border transition-all ${
                  mode === m
                    ? 'bg-[#C9A45C] text-[#0A111F] border-[#C9A45C] font-bold'
                    : 'bg-[#080E1A] text-[#F6F1E7]/75 border-[#F6F1E7]/15 hover:border-[#C9A45C]/50'
                }`}
              >
                {m}
              </button>
            ))}
          </div>
        </div>

        <div className="px-4 py-2 bg-[#C9A45C]/10 border-b border-[#C9A45C]/20 text-[11px] text-[#E5CA8E] flex items-center gap-2">
          <ShieldAlert className="w-3.5 h-3.5 shrink-0" />
          <span>
            {hasApiKey()
              ? 'Live Gemini AI enabled via your local key. Dialogue is AI-generated interpretation, not canonical quotes.'
              : 'Running curated grounded character mode (no API key required). Add your Gemini key in Settings for open-ended AI dialogue.'}
          </span>
        </div>

        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {messages.map((m, idx) => (
            <div key={idx} className={`flex flex-col ${m.role === 'user' ? 'items-end' : 'items-start'}`}>
              <div
                className={`max-w-[85%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'bg-[#C9A45C] text-[#0A111F] font-medium'
                    : 'bg-[#080E1A] border border-[#C9A45C]/25 text-[#F6F1E7]'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] text-[#F6F1E7]/45 mt-1 px-1">{m.sourceLabel}</span>
            </div>
          ))}
          {isTyping && (
            <div className="flex items-center gap-2 text-xs text-[#C9A45C]">
              <Sparkles className="w-3.5 h-3.5 animate-spin" /> {selected.name} is reflecting...
            </div>
          )}
          <div ref={endRef} />
        </div>

        <form onSubmit={handleSend} className="p-4 border-t border-[#C9A45C]/15 flex gap-2">
          <input
            type="text"
            value={input}
            onChange={e => setInput(e.target.value)}
            placeholder={`Ask ${selected.name} about ${mode.toLowerCase()}...`}
            className="flex-1 px-4 py-2.5 rounded-xl bg-[#080E1A] border border-[#C9A45C]/25 text-sm text-[#F6F1E7] placeholder:text-[#F6F1E7]/40 focus:outline-none focus:border-[#C9A45C]"
          />
          <button
            type="submit"
            disabled={isTyping || !input.trim()}
            className="px-4 py-2.5 rounded-xl bg-[#C9A45C] text-[#0A111F] font-bold hover:bg-[#D8B66E] disabled:opacity-50 flex items-center gap-1.5 text-sm"
          >
            <Send className="w-4 h-4" /> Send
          </button>
        </form>
      </div>
    </div>
  );
};

export default CharacterSalon;
