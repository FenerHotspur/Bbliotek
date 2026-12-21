import React, { useState, useEffect } from 'react';
import {
  AppView, UserProfile as UserProfileType, Language, VisitedLocation,
  QuizDifficulty, AppSettings
} from './types';
import WorldLiteraryAtlas from './components/WorldLiteraryAtlas';
import LiteraryTimeMachine from './components/LiteraryTimeMachine';
import DiscoveryEngine from './components/DiscoveryEngine';
import HeritageShowcase from './components/HeritageShowcase';
import LibraryFinder from './components/LibraryFinder';
import Quiz from './components/Quiz';
import { UserProfile } from './components/UserProfile';
import BookReviews from './components/BookReviews';
import CharacterSalon from './components/CharacterSalon';
import BookAdaptations from './components/BookAdaptations';
import CommunityChat from './components/CommunityChat';
import ShelfOrganizer from './components/ShelfOrganizer';
import { SettingsPanel } from './components/SettingsPanel';
import Marginalia from './components/Marginalia';
import ScavengerHunt from './components/ScavengerHunt';
const EbookReader = React.lazy(() => import('./components/EbookReader'));
import { GlobalErrorBoundary } from './components/GlobalErrorBoundary';
import { authService } from './services/authService';
import { playSound } from './utils/soundEffects';
import { ATLAS_LOCATIONS, CITY_QUICK_JUMPS } from './data/literaryAtlasData';
import {
  Map, BookOpen, Library, LayoutDashboard, Trophy, User, Newspaper, Feather,
  Clapperboard, Sparkles, X, Settings, Box, ScanLine, PenTool, WifiOff,
  MessageSquare, Menu, BookMarked, Clock, Compass, Heart, ArrowRight, Globe
} from 'lucide-react';

interface NavGroup {
  title: string;
  items: { view: AppView; label: string; icon: any }[];
}

const FEATURED_PORTALS = [
  { name: 'Copenhagen', subtitle: 'Andersen, Kierkegaard & The Black Diamond', count: 6 },
  { name: 'London', subtitle: 'Holmes, Dickens, Woolf & British Library', count: 5 },
  { name: 'Istanbul', subtitle: 'Pamuk, Sahaflar Çarşısı & Pera Palace', count: 4 },
  { name: 'Konya', subtitle: 'Rumi’s Masnavi & Sufi Literary Heritage', count: 1 },
  { name: 'Tokyo', subtitle: 'Jinbocho Book Town & Murakami Trails', count: 1 },
  { name: 'St. Petersburg', subtitle: 'Dostoevsky’s Streets & Realism', count: 1 },
];

function App() {
  const [isLoadingUser, setIsLoadingUser] = useState(true);
  const [user, setUser] = useState<UserProfileType | null>(null);
  const [currentView, setCurrentView] = useState<AppView>(AppView.DASHBOARD);
  const [contextBook, setContextBook] = useState<string | null>(null);
  const [atlasFocus, setAtlasFocus] = useState<{ city?: string; coords?: { lat: number; lng: number; zoom?: number } } | null>(null);
  const [language, setLanguage] = useState<Language>('en');
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [appSettings, setAppSettings] = useState<AppSettings>({
    soundEnabled: true,
    themeOverride: 'auto',
  });
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const safeLanguage = (['en', 'tr', 'da'].includes(language) ? language : 'en') as Language;

  const navGroups: NavGroup[] = [
    {
      title: 'Explore',
      items: [
        { view: AppView.DASHBOARD, label: 'Overview', icon: LayoutDashboard },
        { view: AppView.MAP, label: 'World Literary Atlas', icon: Map },
        { view: AppView.TIMELINE, label: 'Time Machine', icon: Clock },
        { view: AppView.DISCOVER, label: 'Discover Books', icon: Compass },
        { view: AppView.LIBRARY, label: 'Libraries & Shops', icon: Library },
      ],
    },
    {
      title: 'Intelligence',
      items: [
        { view: AppView.SALON, label: 'Talk to Characters', icon: Feather },
        { view: AppView.QUIZ, label: 'Knowledge Challenges', icon: Trophy },
        { view: AppView.CINEMA, label: 'Books & Cinema', icon: Clapperboard },
        { view: AppView.REVIEWS, label: 'Reviews', icon: Newspaper },
      ],
    },
    {
      title: 'Read & Heritage',
      items: [
        { view: AppView.READER, label: 'E-Book Reader', icon: BookMarked },
        { view: AppView.SHELF, label: 'My Bookshelf', icon: Box },
        { view: AppView.MARGINALIA, label: 'Marginalia', icon: PenTool },
        { view: AppView.COMMUNITY, label: 'Community', icon: MessageSquare },
        { view: AppView.HERITAGE, label: 'Human Side', icon: Heart },
        { view: AppView.SCAVENGER, label: 'Scavenger Hunt', icon: ScanLine },
        { view: AppView.PROFILE, label: 'Profile', icon: User },
      ],
    },
  ];

  useEffect(() => {
    const initApp = async () => {
      try {
        const storedLang = localStorage.getItem('biblioquest_language');
        if (storedLang && ['en', 'tr', 'da'].includes(storedLang)) {
          setLanguage(storedLang as Language);
        }

        let existingUser = authService.validateAndRepairState();
        if (!existingUser) {
          existingUser = await authService.login('guest');
        }
        setUser(existingUser);
        setAppSettings(existingUser.settings || { soundEnabled: true, themeOverride: 'auto' });
      } catch (e) {
        console.error('Init error', e);
      } finally {
        setIsLoadingUser(false);
      }
    };
    initApp();

    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);
    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);
    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  useEffect(() => {
    if (user) authService.saveUserData({ ...user, settings: appSettings });
  }, [user, appSettings]);

  useEffect(() => {
    if (isDarkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [isDarkMode]);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  const navigateTo = (view: AppView, bookContext: string | null = null) => {
    playSound('page-turn');
    setCurrentView(view);
    if (bookContext !== null) setContextBook(bookContext);
    setIsMobileMenuOpen(false);
  };

  const openAtlasCity = (cityName: string) => {
    const found = CITY_QUICK_JUMPS.find(c => c.name.toLowerCase() === cityName.toLowerCase());
    setAtlasFocus({
      city: cityName,
      coords: found ? { lat: found.lat, lng: found.lng, zoom: found.zoom } : undefined,
    });
    navigateTo(AppView.MAP);
  };

  const openAtlasCoords = (coords: { lat: number; lng: number; zoom?: number }, city: string) => {
    setAtlasFocus({ city, coords });
    navigateTo(AppView.MAP);
  };

  const handleVisitLocation = (loc: VisitedLocation) => {
    setUser(prev => {
      if (!prev) return null;
      const existing = prev.visitedLocations || [];
      if (existing.some(v => v.name === loc.name)) return prev;
      showNotification(`Logged "${loc.name}" in your literary passport.`);
      return { ...prev, xp: (prev.xp || 0) + 40, visitedLocations: [loc, ...existing] };
    });
  };

  const handleBookOpened = (title: string) => {
    setUser(prev => prev ? ({
      ...prev,
      currentTitle: title,
      booksRead: Array.from(new Set([...(prev.booksRead || []), title])),
    }) : null);
    setContextBook(title);
  };

  const handleQuizComplete = (data: { xp: number; bookTitle: string; difficulty: QuizDifficulty; score: number; totalQuestions: number }) => {
    setUser(prev => {
      if (!prev) return null;
      const newXp = (prev.xp || 0) + data.xp;
      const newLevel = Math.floor(newXp / 300) + 1;
      showNotification(`Challenge complete! +${data.xp} XP`);
      return {
        ...prev,
        xp: newXp,
        level: newLevel,
        quizHistory: [{
          id: `${Date.now()}`,
          bookTitle: data.bookTitle,
          difficulty: data.difficulty,
          score: data.score,
          totalQuestions: data.totalQuestions,
          xpEarned: data.xp,
          date: new Date().toLocaleDateString(),
        }, ...(prev.quizHistory || [])],
      };
    });
  };

  const handleLogout = async () => {
    await authService.logout();
    const guest = await authService.login('guest');
    setUser(guest);
    setCurrentView(AppView.DASHBOARD);
    showNotification('Reset local reader session.', 'info');
  };

  if (isLoadingUser) {
    return (
      <div className="h-screen atlas-radial-bg flex flex-col items-center justify-center gap-3 text-[#C9A45C]">
        <Sparkles className="w-8 h-8 animate-spin" />
        <span className="font-serif text-xl tracking-wide text-[#F6F1E7]">Opening Project Biblioteket...</span>
      </div>
    );
  }

  return (
    <GlobalErrorBoundary>
      <div className="flex h-screen atlas-radial-bg text-[#F6F1E7] overflow-hidden relative">
        {!isOnline && (
          <div className="fixed top-0 inset-x-0 z-[300] bg-rose-700 text-white text-xs py-1 text-center font-semibold flex justify-center items-center gap-2">
            <WifiOff size={12} /> Offline Mode — Curated Atlas, Timeline, Characters & Challenges remain available
          </div>
        )}

        <SettingsPanel
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          language={safeLanguage}
          onLanguageChange={(l) => { setLanguage(l); localStorage.setItem('biblioquest_language', l); }}
          isDarkMode={isDarkMode}
          onDarkModeToggle={() => setIsDarkMode(!isDarkMode)}
          settings={appSettings}
          onSettingsChange={setAppSettings}
        />

        {notification && (
          <div className="fixed top-5 right-5 z-[250] animate-slideInLeft">
            <div className="glass-panel px-4 py-3 rounded-2xl shadow-2xl border border-[#C9A45C]/40 flex items-center gap-2.5 text-sm">
              <Sparkles className="w-4 h-4 text-[#C9A45C] shrink-0" />
              <span className="font-medium text-[#F6F1E7]">{notification.message}</span>
            </div>
          </div>
        )}

        {/* Desktop Sidebar */}
        <aside className="hidden md:flex flex-col w-68 lg:w-72 bg-[#070D19]/90 border-r border-[#C9A45C]/15 h-full z-20 shrink-0">
          <div
            className="px-6 py-6 flex items-center gap-3 cursor-pointer border-b border-[#C9A45C]/10"
            onClick={() => navigateTo(AppView.DASHBOARD)}
          >
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#C9A45C] to-[#8A6A2E] flex items-center justify-center shadow-gold">
              <BookOpen className="text-[#0A111F]" size={20} />
            </div>
            <div>
              <div className="font-serif text-xl font-bold tracking-wide text-[#F6F1E7] leading-none">
                Biblioteket
              </div>
              <div className="text-[10px] uppercase tracking-[0.22em] text-[#C9A45C] mt-0.5">
                Literary Universe
              </div>
            </div>
          </div>

          <nav className="flex-1 px-3 py-4 space-y-5 overflow-y-auto">
            {navGroups.map(group => (
              <div key={group.title} className="space-y-1">
                <div className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#F6F1E7]/40 mb-1.5">
                  {group.title}
                </div>
                {group.items.map(item => {
                  const active = currentView === item.view;
                  return (
                    <button
                      key={item.view}
                      onClick={() => navigateTo(item.view)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-xl text-sm transition-all ${
                        active
                          ? 'bg-[#C9A45C]/18 text-[#E5CA8E] border border-[#C9A45C]/35 font-semibold'
                          : 'text-[#F6F1E7]/65 hover:text-[#F6F1E7] hover:bg-white/5 border border-transparent'
                      }`}
                    >
                      <item.icon size={17} className={active ? 'text-[#C9A45C]' : 'opacity-70'} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            ))}
          </nav>

          <div className="p-4 border-t border-[#C9A45C]/10 space-y-2">
            {user && (
              <div className="px-3 py-2 rounded-xl bg-[#0E1729] border border-[#C9A45C]/15 flex items-center justify-between text-xs">
                <span className="text-[#F6F1E7]/80 font-medium truncate">{user.name}</span>
                <span className="text-[#C9A45C] font-bold shrink-0">Lvl {user.level} · {user.xp} XP</span>
              </div>
            )}
            <button
              onClick={() => setIsSettingsOpen(true)}
              className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-[#F6F1E7]/80 text-xs font-semibold transition-colors"
            >
              <Settings size={14} /> Settings & API Key
            </button>
          </div>
        </aside>

        {/* Mobile Top Bar */}
        <div
          className="md:hidden fixed top-0 inset-x-0 z-40 h-14 flex items-center justify-between px-4 bg-[#070D19]/95 backdrop-blur border-b border-[#C9A45C]/20"
          style={{ paddingTop: 'env(safe-area-inset-top)' }}
        >
          <button onClick={() => setIsMobileMenuOpen(true)} className="p-2 -ml-2 text-[#F6F1E7]" aria-label="Menu">
            <Menu size={22} />
          </button>
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => navigateTo(AppView.DASHBOARD)}>
            <BookOpen className="text-[#C9A45C]" size={19} />
            <span className="font-serif font-bold text-lg tracking-wide text-[#F6F1E7]">Biblioteket</span>
          </div>
          <button onClick={() => setIsSettingsOpen(true)} className="p-2 -mr-2 text-[#F6F1E7]/80" aria-label="Settings">
            <Settings size={20} />
          </button>
        </div>

        {/* Mobile Drawer */}
        {isMobileMenuOpen && (
          <div className="md:hidden fixed inset-0 z-[150] flex">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => setIsMobileMenuOpen(false)} />
            <div
              className="relative w-72 max-w-[82%] h-full bg-[#070D19] border-r border-[#C9A45C]/25 shadow-2xl flex flex-col animate-fadeIn"
              style={{ paddingTop: 'env(safe-area-inset-top)' }}
            >
              <div className="p-5 flex items-center justify-between border-b border-[#C9A45C]/15">
                <span className="font-serif font-bold text-xl text-[#F6F1E7]">Biblioteket</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="text-[#F6F1E7]/70"><X size={20} /></button>
              </div>
              <nav className="flex-1 p-3 space-y-4 overflow-y-auto">
                {navGroups.map(group => (
                  <div key={group.title} className="space-y-1">
                    <div className="px-3 text-[10px] font-bold uppercase tracking-[0.2em] text-[#C9A45C]/70">{group.title}</div>
                    {group.items.map(item => (
                      <button
                        key={item.view}
                        onClick={() => navigateTo(item.view)}
                        className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm ${
                          currentView === item.view ? 'bg-[#C9A45C]/20 text-[#E5CA8E] font-semibold' : 'text-[#F6F1E7]/75'
                        }`}
                      >
                        <item.icon size={17} /> <span>{item.label}</span>
                      </button>
                    ))}
                  </div>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Main Workspace */}
        <main className="flex-1 overflow-hidden relative">
          <div className="h-full p-4 pt-[4.5rem] md:p-6 lg:p-8">
            {currentView === AppView.DASHBOARD && (
              <div className="h-full overflow-y-auto space-y-8 animate-fadeIn pb-10 max-w-6xl mx-auto">
                {/* Editorial Hero */}
                <section className="glass-panel rounded-3xl p-7 md:p-10 relative overflow-hidden border border-[#C9A45C]/25">
                  <div className="absolute -right-20 -bottom-24 w-80 h-80 rounded-full bg-[#C9A45C]/10 blur-3xl pointer-events-none" />
                  <div className="relative z-10 max-w-3xl space-y-4">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#C9A45C]/15 border border-[#C9A45C]/35 text-[#E5CA8E] text-[11px] font-semibold uppercase tracking-[0.2em]">
                      <Globe className="w-3.5 h-3.5" /> Project Biblioteket · Open Cultural Atlas
                    </div>
                    <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-semibold text-[#F6F1E7] leading-[1.06]">
                      Where books become places, eras, and living conversations.
                    </h1>
                    <p className="text-sm md:text-base text-[#F6F1E7]/75 leading-relaxed max-w-2xl">
                      Explore verified literary geography from Copenhagen to Istanbul and Tokyo, travel through 4,000 years of storytelling, search Open Library in real time, and converse with public-domain characters.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-2">
                      <button
                        onClick={() => navigateTo(AppView.MAP)}
                        className="px-5 py-3 rounded-xl bg-[#C9A45C] text-[#0A111F] font-bold text-sm hover:bg-[#D8B66E] transition-all flex items-center gap-2 shadow-gold"
                      >
                        <Map className="w-4 h-4" /> Open World Literary Atlas
                      </button>
                      <button
                        onClick={() => navigateTo(AppView.DISCOVER)}
                        className="px-5 py-3 rounded-xl bg-[#080E1A] border border-[#C9A45C]/40 text-[#E5CA8E] font-semibold text-sm hover:bg-[#C9A45C]/15 transition-all flex items-center gap-2"
                      >
                        <Compass className="w-4 h-4" /> Search Open Library
                      </button>
                      <button
                        onClick={() => navigateTo(AppView.TIMELINE)}
                        className="px-5 py-3 rounded-xl bg-white/5 border border-white/15 text-[#F6F1E7]/90 font-medium text-sm hover:border-[#C9A45C]/40 transition-all flex items-center gap-2"
                      >
                        <Clock className="w-4 h-4" /> Time Machine
                      </button>
                    </div>
                  </div>
                </section>

                {/* City Portals */}
                <section className="space-y-3">
                  <div className="flex items-center justify-between px-1">
                    <h2 className="font-serif text-2xl font-semibold text-[#F6F1E7]">Literary City Portals</h2>
                    <button onClick={() => navigateTo(AppView.MAP)} className="text-xs text-[#C9A45C] hover:underline flex items-center gap-1">
                      View all {ATLAS_LOCATIONS.length} sites <ArrowRight className="w-3 h-3" />
                    </button>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {FEATURED_PORTALS.map(city => (
                      <button
                        key={city.name}
                        onClick={() => openAtlasCity(city.name)}
                        className="glass-panel rounded-2xl p-5 text-left hover:border-[#C9A45C]/60 transition-all group flex flex-col justify-between gap-2"
                      >
                        <div className="flex items-center justify-between">
                          <span className="font-serif text-2xl font-bold text-[#F6F1E7] group-hover:text-[#E5CA8E] transition-colors">
                            {city.name}
                          </span>
                          <span className="text-[11px] px-2 py-0.5 rounded-full bg-[#080E1A] text-[#C9A45C] border border-[#C9A45C]/25">
                            {city.count} {city.count === 1 ? 'site' : 'sites'}
                          </span>
                        </div>
                        <p className="text-xs text-[#F6F1E7]/65">{city.subtitle}</p>
                      </button>
                    ))}
                  </div>
                </section>

                {/* Core Pillars Grid */}
                <section className="space-y-3">
                  <h2 className="font-serif text-2xl font-semibold text-[#F6F1E7] px-1">Inside the Universe</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { view: AppView.LIBRARY, icon: Library, title: 'Library Network', desc: 'Denmark pilot + live OpenStreetMap bookshops & archives.' },
                      { view: AppView.SALON, icon: Feather, title: 'Character Salon', desc: 'Speak with Raskolnikov, Holmes, Elizabeth Bennet & Hamlet.' },
                      { view: AppView.QUIZ, icon: Trophy, title: 'Knowledge Challenges', desc: 'Reasoning quizzes with historical explanations & ranks.' },
                      { view: AppView.CINEMA, icon: Clapperboard, title: 'Books & Cinema', desc: 'Compare novels against film & TV adaptations.' },
                      { view: AppView.HERITAGE, icon: Heart, title: 'Human Side', desc: 'Celebrating forgotten authors, translators & small libraries.' },
                      { view: AppView.READER, icon: BookMarked, title: 'E-Book Reader', desc: 'Open EPUB, PDF & TXT files directly in your browser.' },
                      { view: AppView.SHELF, icon: Box, title: 'My Bookshelf', desc: 'Organize reading histories and personal collections.' },
                      { view: AppView.COMMUNITY, icon: MessageSquare, title: 'Reader Community', desc: 'Discussions, clubs, and shared literary reflections.' },
                    ].map(card => (
                      <button
                        key={card.view}
                        onClick={() => navigateTo(card.view)}
                        className="glass-panel rounded-2xl p-5 text-left hover:border-[#C9A45C]/55 transition-all space-y-2 group"
                      >
                        <card.icon className="w-6 h-6 text-[#C9A45C] group-hover:scale-105 transition-transform" />
                        <h3 className="font-serif text-xl font-bold text-[#F6F1E7]">{card.title}</h3>
                        <p className="text-xs text-[#F6F1E7]/65 leading-relaxed">{card.desc}</p>
                      </button>
                    ))}
                  </div>
                </section>
              </div>
            )}

            {currentView === AppView.MAP && (
              <WorldLiteraryAtlas
                initialCity={atlasFocus?.city}
                initialFocusCoords={atlasFocus?.coords}
                language={safeLanguage}
                onVisitLocation={handleVisitLocation}
                onOpenBook={(b) => { setContextBook(b); navigateTo(AppView.CINEMA, b); }}
              />
            )}

            {currentView === AppView.TIMELINE && (
              <LiteraryTimeMachine
                onExploreLocation={openAtlasCoords}
                onOpenBook={(b) => { setContextBook(b); navigateTo(AppView.DISCOVER, b); }}
              />
            )}

            {currentView === AppView.DISCOVER && (
              <DiscoveryEngine
                onOpenBook={(b) => { setContextBook(b); showNotification(`Active book set to "${b}"`, 'info'); }}
                onExploreAtlas={openAtlasCity}
              />
            )}

            {currentView === AppView.HERITAGE && <HeritageShowcase />}

            {currentView === AppView.LIBRARY && (
              <LibraryFinder language={safeLanguage} onVisitLocation={handleVisitLocation} />
            )}

            {currentView === AppView.SALON && (
              <CharacterSalon
                booksRead={user?.booksRead || []}
                onNavigateToChallenge={() => navigateTo(AppView.QUIZ)}
                language={safeLanguage}
              />
            )}

            {currentView === AppView.QUIZ && (
              <Quiz
                onComplete={handleQuizComplete}
                language={safeLanguage}
                initialBookTitle={contextBook || undefined}
              />
            )}

            {currentView === AppView.CINEMA && (
              <BookAdaptations initialBookTitle={contextBook || user?.currentTitle} language={safeLanguage} />
            )}

            {currentView === AppView.READER && (
              <React.Suspense fallback={<div className="h-full flex items-center justify-center"><Sparkles className="animate-spin text-[#C9A45C]" /></div>}>
                <EbookReader
                  language={safeLanguage}
                  onBookOpened={handleBookOpened}
                  onOpenFeature={(v, title) => navigateTo(v, title)}
                />
              </React.Suspense>
            )}

            {currentView === AppView.SHELF && user && (
              <ShelfOrganizer
                user={user}
                onUpdateShelves={(s) => setUser({ ...user, shelves: s })}
                language={safeLanguage}
                onOpenQuiz={(b) => navigateTo(AppView.QUIZ, b)}
              />
            )}

            {currentView === AppView.SCAVENGER && (
              <ScavengerHunt
                onComplete={(xp) => handleQuizComplete({ xp, bookTitle: 'Scavenger Hunt', difficulty: 'Medium', score: 1, totalQuestions: 1 })}
                language={safeLanguage}
              />
            )}

            {currentView === AppView.MARGINALIA && user && (
              <Marginalia
                user={user}
                initialBookTitle={contextBook || user.currentTitle || 'Crime and Punishment'}
                language={safeLanguage}
              />
            )}

            {currentView === AppView.REVIEWS && (
              <BookReviews initialBookTitle={contextBook || user?.currentTitle || 'Crime and Punishment'} language={safeLanguage} />
            )}

            {currentView === AppView.COMMUNITY && user && (
              <CommunityChat user={user} language={safeLanguage} />
            )}

            {currentView === AppView.PROFILE && user && (
              <UserProfile
                user={user}
                onUpdateTitle={(t) => setUser({ ...user, currentTitle: t })}
                onUpdateAvatar={(a) => setUser({ ...user, avatar: a })}
                language={safeLanguage}
                onLogout={handleLogout}
                onStartReading={() => navigateTo(AppView.QUIZ)}
                onOpenQuiz={(b) => navigateTo(AppView.QUIZ, b)}
                onOpenReviews={(b) => navigateTo(AppView.REVIEWS, b)}
                onOpenAdaptations={(b) => navigateTo(AppView.CINEMA, b)}
                onGenerateSticker={() => {}}
              />
            )}
          </div>
        </main>
      </div>
    </GlobalErrorBoundary>
  );
}

export default App;
