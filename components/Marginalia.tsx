import React, { useEffect, useState } from 'react';
import { UserProfile, Language, MarginaliaNote } from '../types';
import { translations } from '../translations';
import { playSound } from '../utils/soundEffects';
import { Pen, MoreHorizontal, BookOpen, Bookmark, Share2, Check, Trash2, HardDrive, Users } from 'lucide-react';

interface Props {
  user: UserProfile;
  initialBookTitle: string;
  language: Language;
  onClose?: () => void;
}

// Notes are kept only on this device. There is no shared backend yet, so no
// other readers, friends or curators are shown.
const STORAGE_KEY = 'bbliotek_marginalia_notes_v1';

const loadNotes = (): MarginaliaNote[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

const saveNotes = (notes: MarginaliaNote[]) => {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(notes.slice(0, 500))); } catch { /* storage full or unavailable */ }
};

const LOCAL_TEXT = {
  en: { local: 'Saved on this device only', localHint: 'Your margin notes stay in this browser. Nothing is uploaded.', circleTitle: 'Reading circle', circleBody: 'Shared reading circles need accounts and a server, which Biblioteket does not have yet. Until then, only your own notes appear here.', share: 'Share', copied: 'Copied', remove: 'Delete', count: (n: number) => `${n} note${n === 1 ? '' : 's'} on this device` },
  tr: { local: 'Yalnızca bu cihazda saklanır', localHint: 'Kenar notlarınız bu tarayıcıda kalır. Hiçbir şey yüklenmez.', circleTitle: 'Okuma çevresi', circleBody: 'Paylaşımlı okuma çevreleri hesap ve sunucu gerektirir; Biblioteket’te bu henüz yok. O zamana kadar burada yalnızca kendi notlarınız görünür.', share: 'Paylaş', copied: 'Kopyalandı', remove: 'Sil', count: (n: number) => `Bu cihazda ${n} not` },
  da: { local: 'Gemmes kun på denne enhed', localHint: 'Dine marginnoter bliver i denne browser. Intet uploades.', circleTitle: 'Læsekreds', circleBody: 'Delte læsekredse kræver konti og en server, som Biblioteket ikke har endnu. Indtil da vises kun dine egne noter her.', share: 'Del', copied: 'Kopieret', remove: 'Slet', count: (n: number) => `${n} ${n === 1 ? 'note' : 'noter'} på denne enhed` },
};

const Avatar: React.FC<{ src?: string; name: string }> = ({ src, name }) => {
  const [broken, setBroken] = useState(false);
  if (src && !broken) {
    return <img src={src} alt="" onError={() => setBroken(true)} className="w-6 h-6 rounded-full border border-gold-500/30 bg-midnight-800" />;
  }
  return (
    <span className="w-6 h-6 rounded-full border border-gold-500/30 bg-midnight-800 text-gold-300 text-[11px] font-bold flex items-center justify-center font-sans">
      {(name || '?').trim().charAt(0).toUpperCase()}
    </span>
  );
};

const Marginalia: React.FC<Props> = ({ user, initialBookTitle, language }) => {
  const [bookTitle, setBookTitle] = useState(initialBookTitle);
  const [activeChapter, setActiveChapter] = useState('Chapter 1');
  const [notes, setNotes] = useState<MarginaliaNote[]>(loadNotes);
  const [newNoteText, setNewNoteText] = useState('');
  const [copiedNoteId, setCopiedNoteId] = useState<string | null>(null);

  useEffect(() => { saveNotes(notes); }, [notes]);

  const tRoot = translations[language] || translations['en'];
  const t = tRoot.marginalia || translations['en'].marginalia;
  const lt = (LOCAL_TEXT as any)[language] || LOCAL_TEXT.en;

  const chapters = Array.from({ length: 20 }, (_, i) => `Chapter ${i + 1}`);

  const filteredNotes = notes.filter(note =>
    note.userId === user.id &&
    note.bookTitle.toLowerCase() === bookTitle.trim().toLowerCase() &&
    note.chapter === activeChapter
  );

  const handlePostNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNoteText.trim() || !bookTitle.trim()) return;
    const newNote: MarginaliaNote = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar || '',
      bookTitle: bookTitle.trim(),
      chapter: activeChapter,
      text: newNoteText.trim(),
      date: new Date().toLocaleDateString(language === 'tr' ? 'tr-TR' : language === 'da' ? 'da-DK' : 'en-GB'),
      visibility: 'private',
      reactions: 0,
    };
    setNotes(prev => [newNote, ...prev]);
    setNewNoteText('');
    playSound('click');
  };

  const handleDelete = (id: string) => setNotes(prev => prev.filter(n => n.id !== id));

  const handleShare = async (note: MarginaliaNote) => {
    const shareText = `"${note.text}"\n— Note on ${note.bookTitle}, ${note.chapter}`;
    const shareData = { title: 'Marginalia Note', text: shareText };
    if (navigator.share && navigator.canShare?.(shareData)) {
      try { await navigator.share(shareData); } catch { /* cancelled */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedNoteId(note.id);
      setTimeout(() => setCopiedNoteId(null), 2000);
    } catch { /* clipboard unavailable */ }
  };

  const myCount = notes.filter(n => n.userId === user.id).length;

  return (
    <div className="glass-panel rounded-3xl h-full flex flex-col overflow-hidden font-serif">
      <div className="p-6 border-b border-gold-500/15 z-10">
        <div className="flex flex-col gap-4">
          <div className="flex justify-between items-start gap-4">
            <div>
              <h2 className="text-3xl font-semibold text-ivory-100 flex items-center gap-2">
                <Bookmark className="w-6 h-6 text-gold-400" />
                {t?.title || 'Marginalia'}
              </h2>
              <p className="text-sm text-ivory-100/60 mt-1 font-sans">{lt.localHint}</p>
            </div>
            <span className="hidden sm:flex items-center gap-1.5 px-3 py-1 rounded-full border border-gold-500/25 text-[11px] font-sans font-semibold text-gold-300 whitespace-nowrap">
              <HardDrive className="w-3.5 h-3.5" /> {lt.local}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-3 items-center">
            <div className="relative w-full sm:w-1/2">
              <BookOpen className="absolute left-3 top-3 w-4 h-4 text-gold-500/70" />
              <input
                value={bookTitle}
                onChange={(e) => setBookTitle(e.target.value)}
                aria-label="Book title"
                className="w-full pl-9 pr-4 py-2.5 bg-midnight-950 border border-gold-500/25 rounded-xl text-sm font-bold text-ivory-100 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none font-sans"
              />
            </div>
            <div className="relative w-full sm:w-1/2">
              <select
                value={activeChapter}
                onChange={(e) => setActiveChapter(e.target.value)}
                aria-label="Chapter"
                className="w-full pl-4 pr-8 py-2.5 bg-midnight-950 border border-gold-500/25 rounded-xl text-sm font-bold text-ivory-100 appearance-none focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none font-sans cursor-pointer"
              >
                {chapters.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <div className="absolute right-3 top-3 pointer-events-none">
                <MoreHorizontal className="w-4 h-4 text-gold-500/70" />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="flex-1 flex flex-col md:flex-row overflow-hidden">
        <div className="flex-1 flex flex-col overflow-hidden md:border-r border-ivory-100/10 relative">
          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {filteredNotes.length === 0 ? (
              <div className="text-center py-20 font-sans">
                <Pen className="w-12 h-12 mx-auto mb-3 text-gold-500/40" />
                <p className="text-ivory-100/60">{t?.noNotes || 'No notes yet.'}</p>
              </div>
            ) : (
              filteredNotes.map(note => (
                <div key={note.id} className="relative group">
                  <div className="absolute -left-3 top-0 bottom-0 w-1 rounded-full bg-gold-500/70"></div>
                  <div className="pl-4 pb-6 border-b border-ivory-100/10 border-dashed last:border-0">
                    <div className="flex items-center gap-2 mb-2">
                      <Avatar src={note.userAvatar} name={note.userName} />
                      <span className="text-sm font-bold text-ivory-100 font-sans">{note.userName}</span>
                      <span className="text-xs text-ivory-100/50 font-sans">• {note.date}</span>
                    </div>
                    <p className="text-ivory-100/85 text-lg leading-relaxed italic">"{note.text}"</p>
                    <div className="flex items-center gap-4 mt-3 font-sans">
                      <button
                        onClick={() => handleShare(note)}
                        className="flex items-center gap-1.5 text-ivory-100/60 hover:text-gold-300 transition-colors text-xs font-bold"
                      >
                        {copiedNoteId === note.id ? <Check className="w-3.5 h-3.5 text-gold-300" /> : <Share2 className="w-3.5 h-3.5" />}
                        {copiedNoteId === note.id ? lt.copied : lt.share}
                      </button>
                      <button
                        onClick={() => handleDelete(note.id)}
                        className="flex items-center gap-1.5 text-ivory-100/50 hover:text-rose-300 transition-colors text-xs font-bold"
                      >
                        <Trash2 className="w-3.5 h-3.5" /> {lt.remove}
                      </button>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          <div className="p-4 border-t border-ivory-100/10 bg-midnight-950/40 font-sans">
            <form onSubmit={handlePostNote}>
              <textarea
                value={newNoteText}
                onChange={(e) => setNewNoteText(e.target.value)}
                placeholder={t?.writePlaceholder || 'What are your thoughts?'}
                className="w-full p-4 bg-midnight-950 border border-gold-500/25 rounded-xl text-ivory-100 placeholder:text-ivory-100/40 focus:border-gold-500 focus:ring-2 focus:ring-gold-500/20 outline-none resize-none h-24 text-sm"
              />
              <div className="flex justify-between items-center mt-3">
                <span className="text-[11px] text-ivory-100/50">{lt.count(myCount)}</span>
                <button
                  type="submit"
                  disabled={!newNoteText.trim() || !bookTitle.trim()}
                  className="px-6 py-2 bg-gold-500 text-white rounded-full font-bold text-sm hover:bg-gold-400 disabled:opacity-40 transition-colors"
                >
                  {t?.post || 'Post'}
                </button>
              </div>
            </form>
          </div>
        </div>

        <aside className="w-full md:w-64 p-4 hidden md:block overflow-y-auto font-sans bg-midnight-950/30">
          <h3 className="text-xs font-bold text-gold-400 uppercase tracking-wider mb-3 flex items-center gap-2">
            <Users className="w-3.5 h-3.5" /> {lt.circleTitle}
          </h3>
          <p className="text-xs leading-relaxed text-ivory-100/65">{lt.circleBody}</p>
        </aside>
      </div>
    </div>
  );
};

export default Marginalia;
