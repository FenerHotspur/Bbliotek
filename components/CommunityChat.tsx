import React, { useEffect, useRef, useState } from 'react';
import { UserProfile, Language } from '../types';
import { translations } from '../translations';
import { playSound } from '../utils/soundEffects';
import { Send, Hash, MessageSquare, Shield, HardDrive, Trash2 } from 'lucide-react';

interface Props {
  user: UserProfile;
  language: Language;
}

interface ChatMessage {
  id: string;
  userId: string;
  userName: string;
  userAvatar: string;
  text: string;
  timestamp: string;
}

interface Channel {
  id: string;
  name: string;
  description: string;
  category: 'General' | 'Genre' | 'Topic';
}

const CHANNELS: Channel[] = [
  { id: 'general', name: 'general', description: 'General book discussions', category: 'General' },
  { id: 'fantasy', name: 'fantasy-club', description: 'Wizards, dragons, and magic systems', category: 'Genre' },
  { id: 'scifi', name: 'scifi-future', description: 'Space operas and cyberpunk', category: 'Genre' },
  { id: 'classics', name: 'classics', description: 'Jane Austen to Dostoyevsky', category: 'Genre' },
  { id: 'recommendations', name: 'recommendations', description: 'Ask for your next read', category: 'Topic' },
  { id: 'spoilers', name: 'spoiler-zone', description: 'Plot twists discussion (Beware!)', category: 'Topic' },
];

// There is no chat server yet: no other readers, no online count and no
// simulated replies. Messages are drafts kept only in this browser.
const STORAGE_KEY = 'bbliotek_community_local_v1';

const loadMessages = (): Record<string, ChatMessage[]> => {
  try {
    const parsed = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
};

const LOCAL_TEXT = {
  en: { banner: 'Live book clubs need accounts and a chat server, which Biblioteket does not have yet. For now, messages you write here are saved only in this browser — nobody else can see them.', badge: 'Local only', empty: 'No messages yet. Jot down a thought for this channel — it stays on your device.', clear: 'Clear channel' },
  tr: { banner: 'Canlı kitap kulüpleri hesap ve sohbet sunucusu gerektirir; Biblioteket’te bu henüz yok. Şimdilik buraya yazdığınız mesajlar yalnızca bu tarayıcıda saklanır — başka kimse göremez.', badge: 'Yalnızca yerel', empty: 'Henüz mesaj yok. Bu kanal için bir düşünce yazın — cihazınızda kalır.', clear: 'Kanalı temizle' },
  da: { banner: 'Live bogklubber kræver konti og en chatserver, som Biblioteket ikke har endnu. Indtil videre gemmes beskeder, du skriver her, kun i denne browser — ingen andre kan se dem.', badge: 'Kun lokalt', empty: 'Ingen beskeder endnu. Skriv en tanke til denne kanal — den bliver på din enhed.', clear: 'Ryd kanal' },
};

const Avatar: React.FC<{ src?: string; name: string; size?: string }> = ({ src, name, size = 'w-8 h-8' }) => {
  const [broken, setBroken] = useState(false);
  if (src && !broken) {
    return <img src={src} alt="" onError={() => setBroken(true)} className={`${size} rounded-full border border-gold-500/30 bg-midnight-800`} />;
  }
  return (
    <span className={`${size} rounded-full border border-gold-500/30 bg-midnight-800 text-gold-300 text-xs font-bold flex items-center justify-center`}>
      {(name || '?').trim().charAt(0).toUpperCase()}
    </span>
  );
};

const CommunityChat: React.FC<Props> = ({ user, language }) => {
  const [activeChannel, setActiveChannel] = useState<string>('general');
  const [messages, setMessages] = useState<Record<string, ChatMessage[]>>(loadMessages);
  const [inputText, setInputText] = useState('');
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const t = (translations[language] || translations['en']).community || translations['en'].community;
  const lt = (LOCAL_TEXT as any)[language] || LOCAL_TEXT.en;

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(messages)); } catch { /* ignore */ }
  }, [messages]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, activeChannel]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const newMessage: ChatMessage = {
      id: Date.now().toString(),
      userId: user.id,
      userName: user.name,
      userAvatar: user.avatar || '',
      text: inputText.trim(),
      timestamp: new Date().toLocaleString([], { dateStyle: 'short', timeStyle: 'short' }),
    };
    playSound('click');
    setMessages(prev => ({ ...prev, [activeChannel]: [...(prev[activeChannel] || []), newMessage].slice(-200) }));
    setInputText('');
  };

  const clearChannel = () => setMessages(prev => ({ ...prev, [activeChannel]: [] }));

  const currentMessages = messages[activeChannel] || [];
  const currentChannelInfo = CHANNELS.find(c => c.id === activeChannel);

  return (
    <div className="glass-panel rounded-3xl h-full flex overflow-hidden">
      {/* Channels */}
      <div className="w-64 bg-midnight-950/50 border-r border-ivory-100/10 flex-col hidden md:flex">
        <div className="p-5 border-b border-ivory-100/10">
          <h2 className="font-serif font-semibold text-2xl text-ivory-100">{t.title}</h2>
          <div className="flex items-center gap-1.5 mt-1 text-xs font-semibold text-gold-300">
            <HardDrive className="w-3.5 h-3.5" /> {lt.badge}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-3 space-y-6">
          {(['General', 'Genre', 'Topic'] as const).map(category => (
            <div key={category}>
              <h3 className="px-3 text-xs font-bold text-ivory-100/45 uppercase tracking-wider mb-2">{category}</h3>
              <div className="space-y-1">
                {CHANNELS.filter(c => c.category === category).map(channel => (
                  <button
                    key={channel.id}
                    onClick={() => setActiveChannel(channel.id)}
                    className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                      activeChannel === channel.id
                        ? 'bg-gold-500/15 text-gold-300 border border-gold-500/30'
                        : 'text-ivory-100/70 border border-transparent hover:bg-midnight-800 hover:text-ivory-100'
                    }`}
                  >
                    <Hash className={`w-4 h-4 ${activeChannel === channel.id ? 'text-gold-400' : 'text-ivory-100/40'}`} />
                    <span className="truncate">{channel.name}</span>
                  </button>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="p-4 bg-midnight-950/70 border-t border-ivory-100/10 flex items-center gap-3">
          <Avatar src={user.avatar} name={user.name} />
          <div className="flex-1 min-w-0">
            <div className="text-sm font-bold text-ivory-100 truncate">{user.name}</div>
            <div className="text-xs text-ivory-100/50">#{user.id.substring(0, 6)}</div>
          </div>
        </div>
      </div>

      {/* Chat area */}
      <div className="flex-1 flex flex-col min-w-0">
        <div className="px-6 py-4 border-b border-ivory-100/10 flex items-center justify-between gap-3 z-10">
          <div className="flex items-center gap-3 min-w-0">
            <Hash className="w-6 h-6 text-gold-400 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-bold text-ivory-100 truncate">{currentChannelInfo?.name}</h3>
              <p className="text-xs text-ivory-100/55 hidden sm:block">{currentChannelInfo?.description}</p>
            </div>
          </div>
          {currentMessages.length > 0 && (
            <button onClick={clearChannel} className="flex items-center gap-1.5 text-xs font-semibold text-ivory-100/55 hover:text-rose-300 transition-colors px-2 py-1 rounded-lg">
              <Trash2 className="w-3.5 h-3.5" /> {lt.clear}
            </button>
          )}
        </div>

        {/* Mobile channel picker */}
        <div className="md:hidden flex gap-1.5 overflow-x-auto no-scrollbar px-4 py-2 border-b border-ivory-100/10">
          {CHANNELS.map(channel => (
            <button
              key={channel.id}
              onClick={() => setActiveChannel(channel.id)}
              className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap border ${activeChannel === channel.id ? 'bg-gold-500 text-white border-gold-500' : 'border-ivory-100/15 text-ivory-100/70'}`}
            >
              #{channel.name}
            </button>
          ))}
        </div>

        <div className="mx-4 mt-4 rounded-xl border border-gold-500/25 bg-midnight-950/60 px-4 py-3 text-xs leading-relaxed text-ivory-100/75 flex gap-2">
          <HardDrive className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
          <span>{lt.banner}</span>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {currentMessages.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full text-center text-ivory-100/55 gap-2 py-10">
              <MessageSquare className="w-12 h-12 text-gold-500/40" />
              <p className="max-w-sm text-sm">{lt.empty}</p>
            </div>
          ) : (
            currentMessages.map(msg => (
              <div key={msg.id} className="flex gap-4 flex-row-reverse">
                <div className="flex-shrink-0 self-end">
                  <Avatar src={msg.userAvatar} name={msg.userName} />
                </div>
                <div className="flex flex-col max-w-[75%] items-end">
                  <div className="flex items-baseline gap-2 mb-1 px-1">
                    <span className="text-xs font-bold text-ivory-100/80">{msg.userName}</span>
                    <span className="text-[10px] text-ivory-100/45">{msg.timestamp}</span>
                  </div>
                  <div className="px-4 py-2.5 rounded-2xl rounded-br-none text-sm leading-relaxed bg-gold-500 text-white">
                    {msg.text}
                  </div>
                </div>
              </div>
            ))
          )}
          <div ref={messagesEndRef} />
        </div>

        <div className="p-4 border-t border-ivory-100/10 bg-midnight-950/40">
          <form onSubmit={handleSendMessage} className="flex gap-2 items-center bg-midnight-950 border border-gold-500/25 rounded-xl p-2 focus-within:border-gold-500 focus-within:ring-4 focus-within:ring-gold-500/10 transition-all">
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              placeholder={`${t.placeholder} #${currentChannelInfo?.name}`}
              className="flex-1 bg-transparent border-none focus:ring-0 focus:outline-none text-ivory-100 placeholder:text-ivory-100/40 text-sm font-medium py-2 px-2"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              aria-label="Send"
              className="bg-gold-500 text-white p-2 rounded-lg hover:bg-gold-400 disabled:opacity-40 transition-colors"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <p className="text-[10px] text-ivory-100/45 flex items-center justify-center gap-1 mt-2">
            <Shield className="w-3 h-3" /> Community guidelines apply. Be kind to fellow readers.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CommunityChat;
