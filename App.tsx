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
  MessageSquare, Menu, BookMarked, Clock, Compass, Heart, ArrowRight, Search, ChevronDown
} from 'lucide-react';
import HomeWorldMap from './components/HomeWorldMap';
import { LITERARY_TIMELINE } from './data/literaryTimelineData';

interface NavItem {
  view: AppView;
  label: string;
  icon: any;
  desc: string;
}

const COVER_STRIP = [
  { title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', year: '1866', style: 'bg-ink text-white border-ink' },
  { title: 'Fairy Tales', author: 'H. C. Andersen', year: '1835', style: 'bg-cobalt text-white border-cobalt' },
  { title: 'Mrs Dalloway', author: 'Virginia Woolf', year: '1925', style: 'bg-surface text-ink border-hairline' },
  { title: 'My Name Is Red', author: 'Orhan Pamuk', year: '1998', style: 'bg-vermilion text-white border-vermilion' },
  { title: 'Fear and Trembling', author: 'Søren Kierkegaard', year: '1843', style: 'bg-canvas text-ink border-ink' },
  { title: 'Kafka on the Shore', author: 'Haruki Murakami', year: '2002', style: 'bg-ink text-white border-ink' },
  { title: 'Pride and Prejudice', author: 'Jane Austen', year: '1813', style: 'bg-surface text-cobalt border-cobalt' },
  { title: 'Ulysses', author: 'James Joyce', year: '1922', style: 'bg-cobalt text-white border-cobalt' },
];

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
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [isMoreOpen, setIsMoreOpen] = useState(false);
  const [heroQuery, setHeroQuery] = useState('');
  const [discoverQuery, setDiscoverQuery] = useState<string | undefined>(undefined);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [appSettings, setAppSettings] = useState<AppSettings>({
    soundEnabled: true,
    themeOverride: 'auto',
  });
  const [isOnline, setIsOnline] = useState(navigator.onLine);
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  const safeLanguage = (['en', 'tr', 'da'].includes(language) ? language : 'en') as Language;

  const primaryNav: NavItem[] = [
    { view: AppView.DISCOVER, label: 'Discover', icon: Compass, desc: 'Search Open Library and explore by theme and mood.' },
    { view: AppView.MAP, label: 'World Map', icon: Map, desc: 'Literary places, author homes and bookshops worldwide.' },
    { view: AppView.LIBRARY, label: 'Library', icon: Library, desc: 'Find libraries, bookshops and sahaflar near you.' },
    { view: AppView.COMMUNITY, label: 'Community', icon: MessageSquare, desc: 'Book-club channels — local drafts until accounts exist.' },
    { view: AppView.TIMELINE, label: 'Time Machine', icon: Clock, desc: 'Literary movements from 2100 BCE to today.' },
  ];

  const moreNav: NavItem[] = [
    { view: AppView.READER, label: 'E-Book Reader', icon: BookMarked, desc: 'Open EPUB, PDF and TXT files in your browser.' },
    { view: AppView.SHELF, label: 'My Bookshelf', icon: Box, desc: 'Organise your own reading shelves.' },
    { view: AppView.MARGINALIA, label: 'Marginalia', icon: PenTool, desc: 'Private margin notes, kept on this device.' },
    { view: AppView.REVIEWS, label: 'Reviews', icon: Newspaper, desc: 'Recent and historic press reviews (needs your Gemini key).' },
    { view: AppView.SALON, label: 'Talk to Characters', icon: Feather, desc: 'Raskolnikov, Holmes, Elizabeth Bennet and more.' },
    { view: AppView.QUIZ, label: 'Knowledge Challenges', icon: Trophy, desc: 'Reasoning quizzes with explanations.' },
    { view: AppView.CINEMA, label: 'Books & Cinema', icon: Clapperboard, desc: 'How novels changed on screen.' },
    { view: AppView.HERITAGE, label: 'Human Side', icon: Heart, desc: 'Translators, booksellers and small libraries.' },
    { view: AppView.SCAVENGER, label: 'Scavenger Hunt', icon: ScanLine, desc: 'Find real-world book-themed items.' },
    { view: AppView.PROFILE, label: 'Profile', icon: User, desc: 'Your level, passport and reading history.' },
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
    setIsMoreOpen(false);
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
      <div className="h-screen bg-canvas flex flex-col items-center justify-center gap-3 text-ink">
        <span className="font-display text-sm font-semibold uppercase tracking-[0.2em] text-graphite">Biblioteket</span>
        <span className="h-px w-24 bg-cobalt animate-pulse" />
      </div>
    );
  }

  const submitHeroSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroQuery.trim();
    if (!q) { navigateTo(AppView.DISCOVER); return; }
    setDiscoverQuery(q);
    navigateTo(AppView.DISCOVER);
  };

  const NavButton: React.FC<{ view: AppView; label: string; className?: string }> = ({ view, label, className = '' }) => {
    const active = currentView === view;
    return (
      <button
        onClick={() => navigateTo(view)}
        aria-current={active ? 'page' : undefined}
        className={`relative px-1 py-5 text-sm font-medium transition-colors ${active ? 'text-ink' : 'text-graphite hover:text-ink'} ${className}`}
      >
        {label}
        {active && <span className="absolute left-0 right-0 -bottom-px h-[2px] bg-cobalt" />}
      </button>
    );
  };

  return (
    <GlobalErrorBoundary>
      <div className="flex flex-col h-screen bg-canvas text-ink overflow-hidden relative">
        {!isOnline && (
          <div className="shrink-0 bg-vermilion text-white text-xs py-1 text-center font-semibold flex justify-center items-center gap-2">
            <WifiOff size={12} /> Offline — curated Atlas, Timeline, Characters & Challenges remain available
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
          <div className="fixed top-20 right-5 z-[250] animate-slideInLeft max-w-[calc(100vw-2.5rem)]">
            <div className="bg-surface px-4 py-3 rounded-lg border border-hairline border-l-2 border-l-cobalt flex items-center gap-2.5 text-sm">
              <span className="font-medium text-ink">{notification.message}</span>
            </div>
          </div>
        )}

        {/* Top navigation */}
        <header className="shrink-0 bg-surface border-b border-hairline z-40" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
          <div className="max-w-[1440px] mx-auto h-16 px-4 md:px-8 flex items-center justify-between gap-6">
            <button onClick={() => navigateTo(AppView.DASHBOARD)} className="flex items-center gap-2.5 shrink-0" aria-label="Biblioteket home">
              <span className="w-7 h-7 bg-ink text-white flex items-center justify-center font-display font-bold text-sm rounded-[3px]">B</span>
              <span className="font-display font-bold text-lg tracking-tight text-ink">Biblioteket</span>
            </button>

            <nav className="hidden lg:flex items-center gap-7 h-16" aria-label="Primary">
              {primaryNav.map(item => <NavButton key={item.view} view={item.view} label={item.label} />)}
              <div className="relative">
                <button
                  onClick={() => setIsMoreOpen(o => !o)}
                  aria-expanded={isMoreOpen}
                  className={`flex items-center gap-1 py-5 text-sm font-medium transition-colors ${moreNav.some(i => i.view === currentView) ? 'text-ink' : 'text-graphite hover:text-ink'}`}
                >
                  More <ChevronDown size={14} className={`transition-transform ${isMoreOpen ? 'rotate-180' : ''}`} />
                </button>
                {isMoreOpen && (
                  <>
                    <div className="fixed inset-0 z-40" onClick={() => setIsMoreOpen(false)} />
                    <div className="absolute right-0 top-full mt-px z-50 w-64 bg-surface border border-hairline py-2">
                      {moreNav.map(item => (
                        <button
                          key={item.view}
                          onClick={() => { setIsMoreOpen(false); navigateTo(item.view); }}
                          className={`w-full flex items-center gap-3 px-4 py-2 text-sm text-left transition-colors ${currentView === item.view ? 'text-cobalt font-semibold' : 'text-ink hover:bg-canvas'}`}
                        >
                          <item.icon size={15} className="text-graphite" /> {item.label}
                        </button>
                      ))}
                    </div>
                  </>
                )}
              </div>
            </nav>

            <div className="flex items-center gap-1 shrink-0">
              {user && (
                <button
                  onClick={() => navigateTo(AppView.PROFILE)}
                  className="hidden sm:flex items-center gap-2 px-3 py-1.5 text-xs font-medium text-graphite hover:text-ink border border-hairline rounded-md"
                >
                  <User size={14} /> {user.name} · Lvl {user.level}
                </button>
              )}
              <button onClick={() => setIsSettingsOpen(true)} className="p-2 text-graphite hover:text-ink" aria-label="Settings & API key">
                <Settings size={19} />
              </button>
              <button onClick={() => setIsMobileMenuOpen(true)} className="lg:hidden p-2 -mr-2 text-ink" aria-label="Open menu">
                <Menu size={22} />
              </button>
            </div>
          </div>
        </header>

        {/* Mobile / tablet drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden fixed inset-0 z-[150] flex justify-end">
            <div className="absolute inset-0 bg-ink/30" onClick={() => setIsMobileMenuOpen(false)} />
            <div className="relative w-80 max-w-[86%] h-full bg-surface border-l border-hairline flex flex-col animate-fadeIn" style={{ paddingTop: 'env(safe-area-inset-top)' }}>
              <div className="h-16 px-5 flex items-center justify-between border-b border-hairline">
                <span className="font-display font-bold text-lg">Menu</span>
                <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 -mr-2 text-ink" aria-label="Close menu"><X size={20} /></button>
              </div>
              <nav className="flex-1 overflow-y-auto">
                {primaryNav.map(item => (
                  <button
                    key={item.view}
                    onClick={() => navigateTo(item.view)}
                    className={`w-full flex items-center justify-between px-5 py-4 border-b border-hairline font-display text-xl font-semibold text-left ${currentView === item.view ? 'text-cobalt' : 'text-ink'}`}
                  >
                    {item.label} <ArrowRight size={18} className="text-graphite" />
                  </button>
                ))}
                <div className="px-5 pt-6 pb-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-graphite">More</div>
                {moreNav.map(item => (
                  <button
                    key={item.view}
                    onClick={() => navigateTo(item.view)}
                    className={`w-full flex items-center gap-3 px-5 py-2.5 text-sm text-left ${currentView === item.view ? 'text-cobalt font-semibold' : 'text-ink'}`}
                  >
                    <item.icon size={15} className="text-graphite" /> {item.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>
        )}

        {/* Main Workspace */}
        <main className="flex-1 overflow-hidden relative isolate">
          <div className={currentView === AppView.DASHBOARD ? 'h-full' : 'h-full max-w-[1440px] mx-auto p-4 md:p-6 lg:p-8'}>
            {currentView === AppView.DASHBOARD && (
              <div className="h-full overflow-y-auto overflow-x-hidden animate-fadeIn">
                {/* Hero */}
                <section className="border-b border-hairline bg-surface">
                  <div className="max-w-[1440px] mx-auto grid lg:grid-cols-12">
                    <div className="lg:col-span-6 xl:col-span-5 px-5 md:px-8 py-12 md:py-16 lg:py-20 flex flex-col justify-center gap-6 lg:border-r border-hairline">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-cobalt">Project Biblioteket</span>
                      <h1 className="font-display font-bold uppercase text-ink leading-[0.95] tracking-[-0.03em] text-[2.6rem] sm:text-6xl xl:text-7xl break-words">
                        The world is full of stories.
                      </h1>
                      <p className="text-base md:text-lg text-graphite max-w-md leading-relaxed">
                        Discover the books, people, places and ideas connecting humanity.
                      </p>
                      <form onSubmit={submitHeroSearch} className="flex w-full max-w-lg border border-ink rounded-md overflow-hidden bg-surface focus-within:border-cobalt">
                        <label htmlFor="hero-search" className="sr-only">Search books, authors or subjects</label>
                        <span className="pl-4 flex items-center text-graphite"><Search size={18} /></span>
                        <input
                          id="hero-search"
                          value={heroQuery}
                          onChange={(e) => setHeroQuery(e.target.value)}
                          placeholder="Search books, authors, subjects…"
                          className="flex-1 min-w-0 px-3 py-3.5 text-sm bg-transparent outline-none placeholder:text-graphite/70"
                        />
                        <button type="submit" className="px-5 bg-ink text-white text-sm font-semibold hover:bg-cobalt transition-colors">Search</button>
                      </form>
                      <div className="flex flex-wrap gap-x-5 gap-y-2 text-sm">
                        <button onClick={() => navigateTo(AppView.MAP)} className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-cobalt">Open the World Map</button>
                        <button onClick={() => navigateTo(AppView.TIMELINE)} className="font-medium text-ink underline decoration-hairline underline-offset-4 hover:decoration-cobalt">Travel the Time Machine</button>
                      </div>
                    </div>
                    <div className="lg:col-span-6 xl:col-span-7 border-t lg:border-t-0 border-hairline">
                      <HomeWorldMap onOpenCity={openAtlasCity} />
                    </div>
                  </div>
                </section>

                {/* Editorial split: cities */}
                <section className="max-w-[1440px] mx-auto px-5 md:px-8 py-12 md:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 border-b border-hairline">
                  <div className="lg:col-span-4 space-y-3">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-vermilion">01 — Places</span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">Cities written into literature.</h2>
                    <p className="text-graphite text-sm leading-relaxed max-w-sm">
                      {ATLAS_LOCATIONS.length} verified sites — fictional settings, author homes, libraries and bookshops — mapped with their sources.
                    </p>
                    <button onClick={() => navigateTo(AppView.MAP)} className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:underline underline-offset-4">
                      Explore the World Map <ArrowRight size={15} />
                    </button>
                  </div>
                  <ul className="lg:col-span-8 border-t border-hairline">
                    {FEATURED_PORTALS.map((city, i) => (
                      <li key={city.name}>
                        <button onClick={() => openAtlasCity(city.name)} className="group w-full grid grid-cols-[2.5rem_1fr_auto] sm:grid-cols-[3rem_14rem_1fr_auto] items-baseline gap-3 sm:gap-4 py-4 border-b border-hairline text-left">
                          <span className="font-display text-sm text-graphite tabular-nums">{String(i + 1).padStart(2, '0')}</span>
                          <span className="font-display text-2xl md:text-3xl font-semibold text-ink group-hover:text-cobalt transition-colors">{city.name}</span>
                          <span className="hidden sm:block text-sm text-graphite truncate">{city.subtitle}</span>
                          <span className="text-xs text-graphite whitespace-nowrap">{city.count} {city.count === 1 ? 'site' : 'sites'} →</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </section>

                {/* Typographic cover strip */}
                <section className="border-b border-hairline bg-surface">
                  <div className="max-w-[1440px] mx-auto px-5 md:px-8 pt-12 md:pt-16 pb-4 flex flex-wrap items-end justify-between gap-4">
                    <div className="space-y-2">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-vermilion">02 — Books</span>
                      <h2 className="font-display text-3xl md:text-4xl font-bold">Start with a classic.</h2>
                    </div>
                    <button onClick={() => navigateTo(AppView.DISCOVER)} className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:underline underline-offset-4">
                      Discover more books <ArrowRight size={15} />
                    </button>
                  </div>
                  <div className="max-w-[1440px] mx-auto px-5 md:px-8 pb-12 md:pb-16">
                    <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x pb-1">
                      {COVER_STRIP.map(book => (
                        <button
                          key={book.title}
                          onClick={() => { setDiscoverQuery(book.title); navigateTo(AppView.DISCOVER, book.title); }}
                          className={`snap-start shrink-0 w-40 sm:w-44 aspect-[2/3] p-4 flex flex-col justify-between text-left rounded-[3px] border transition-transform hover:-translate-y-1 ${book.style}`}
                        >
                          <span className="text-[10px] font-semibold uppercase tracking-[0.18em] opacity-70">{book.year}</span>
                          <span className="font-display font-bold uppercase leading-[0.95] text-xl break-words">{book.title}</span>
                          <span className="text-xs font-medium opacity-80">{book.author}</span>
                        </button>
                      ))}
                    </div>
                  </div>
                </section>

                {/* Time Machine movement rows */}
                <section className="max-w-[1440px] mx-auto px-5 md:px-8 py-12 md:py-16 grid lg:grid-cols-12 gap-8 lg:gap-12 border-b border-hairline">
                  <div className="lg:col-span-4 space-y-3 lg:order-2">
                    <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-vermilion">03 — Eras</span>
                    <h2 className="font-display text-3xl md:text-4xl font-bold leading-tight">Four thousand years of movements.</h2>
                    <p className="text-graphite text-sm leading-relaxed max-w-sm">
                      Follow storytelling from clay tablets to the global present, and jump to where each era's key works were set.
                    </p>
                    <button onClick={() => navigateTo(AppView.TIMELINE)} className="inline-flex items-center gap-2 text-sm font-semibold text-cobalt hover:underline underline-offset-4">
                      Open the Time Machine <ArrowRight size={15} />
                    </button>
                  </div>
                  <ol className="lg:col-span-8 lg:order-1 border-t border-hairline">
                    {LITERARY_TIMELINE.map(era => (
                      <li key={era.id}>
                        <button onClick={() => navigateTo(AppView.TIMELINE)} className="group w-full grid grid-cols-1 sm:grid-cols-[11rem_1fr_auto] items-baseline gap-1 sm:gap-6 py-4 border-b border-hairline text-left">
                          <span className="font-display text-sm text-graphite tabular-nums">{era.span}</span>
                          <span className="font-display text-xl md:text-2xl font-semibold text-ink group-hover:text-cobalt transition-colors">{era.label}</span>
                          <ArrowRight size={16} className="hidden sm:block text-graphite group-hover:text-cobalt" />
                        </button>
                      </li>
                    ))}
                  </ol>
                </section>

                {/* Everything else */}
                <section className="max-w-[1440px] mx-auto px-5 md:px-8 py-12 md:py-16">
                  <span className="text-[11px] font-semibold uppercase tracking-[0.2em] text-vermilion">04 — Inside Biblioteket</span>
                  <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-4 border-t border-l border-hairline">
                    {[...primaryNav.filter(i => i.view !== AppView.DASHBOARD), ...moreNav].map(item => (
                      <button
                        key={item.view}
                        onClick={() => navigateTo(item.view)}
                        className="group p-5 border-r border-b border-hairline text-left bg-surface hover:bg-canvas transition-colors flex flex-col gap-3 min-h-[8.5rem]"
                      >
                        <item.icon size={18} className="text-graphite group-hover:text-cobalt" />
                        <span className="font-display text-lg font-semibold text-ink">{item.label}</span>
                        <span className="text-xs text-graphite leading-relaxed">{item.desc}</span>
                      </button>
                    ))}
                  </div>
                  <p className="mt-10 text-xs text-graphite">Biblioteket · Open Library, OpenStreetMap & public-domain sources · No tracking, no account required.</p>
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
                initialQuery={discoverQuery}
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
              <React.Suspense fallback={<div className="h-full flex items-center justify-center"><span className="text-sm text-graphite">Loading reader…</span></div>}>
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
