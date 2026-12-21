
export type Language = 'en' | 'tr' | 'da';

export type QuizDifficulty = 'Easy' | 'Medium' | 'Hard';

export enum AppView {
  DASHBOARD = 'DASHBOARD',
  MAP = 'MAP',
  LIBRARY = 'LIBRARY',
  QUIZ = 'QUIZ',
  PROFILE = 'PROFILE',
  REVIEWS = 'REVIEWS',
  SALON = 'SALON',
  CINEMA = 'CINEMA',
  COMMUNITY = 'COMMUNITY',
  SHELF = 'SHELF',
  SCAVENGER = 'SCAVENGER',
  MARGINALIA = 'MARGINALIA',
  READER = 'READER',
  TIMELINE = 'TIMELINE',
  DISCOVER = 'DISCOVER',
  HERITAGE = 'HERITAGE'
}

export type ThemeType = 'default' | 'cyber' | 'arcane' | 'vintage' | 'noir' | 'blush' | 'wilderness' | 'oceanic' | 'royal' | 'academic';

export interface ThemeConfig {
  id: ThemeType;
  primary: string; // Tailwind color name (e.g. 'indigo')
  bg: string;      // Main background class
  surface: string;  // Panel surface class
  border: string;   // Border color class
  text: string;     // Text color class
  accent: string;   // Accent color class (buttons etc)
  font: 'font-sans' | 'font-serif';
  pattern: string;  // Background pattern/gradient
}

export interface AppSettings {
  soundEnabled: boolean;
  themeOverride: ThemeType | 'auto';
}

export type ChallengeMode = 
  | 'TRIVIA' 
  | 'CONNECTIONS' 
  | 'JIGSAW' 
  | 'BLUR' 
  | 'BALANCER' 
  | 'SHOWDOWN' 
  | 'BLIND_DATE' 
  | 'MATCHMAKER'
  | 'SHELFIE'
  | 'SIX_WORD'
  | 'STORY_CHAIN'
  | 'CAPTION'
  | 'SCAVENGER';

export interface Book {
  title: string;
  author: string;
}

export interface BookDetails {
  title: string;
  author: string;
  summary: string;
  publishedYear: string;
  genre: string;
  spotifySearchQuery?: string;
}

export interface QuizQuestion {
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface RealWorldLocationInfo {
    address?: string;
    rating?: string;
    mapsUri?: string;
}

export interface BookLocation {
  locationName: string;
  latitude: number;
  longitude: number;
  description: string;
  locationType: 'primary' | 'secondary';
  realWorldInfo?: RealWorldLocationInfo;
}

export type PlaceType = 'library' | 'bookstore' | 'secondhand' | 'museum' | 'setting';

export interface VisitedLocation {
  id: string;
  name: string;
  type: PlaceType;
  date: string;
  address?: string;
  coordinates?: { lat: number; lng: number };
}

export interface Library {
  name: string;
  address: string;
  latitude?: number;
  longitude?: number;
  distance?: string;
  mapsUri?: string;
  rating?: string;
  description?: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  imageUrl?: string; // Base64 string of the sticker
  dateEarned: string;
  isLoading?: boolean;
  progress?: number;
  maxProgress?: number;
}

export interface Challenge {
  id: string;
  title: string;
  description: string;
  type: 'genre' | 'streak' | 'quiz_count';
  target: number;
  current: number;
  rewardXp: number;
  icon: string; // Lucide icon name or simple string identifier
}

export interface Streak {
  currentCount: number;
  lastLoginDate: string;
  maxStreak: number;
}

export interface LeaderboardUser {
  id: string;
  name: string;
  avatar: string;
  level: number;
  xp: number;
  streak: number;
}

export interface QuizResult {
  id: string;
  bookTitle: string;
  difficulty: QuizDifficulty;
  score: number;
  totalQuestions: number;
  xpEarned: number;
  date: string;
}

export type AuthProvider = 'google' | 'apple' | 'twitter' | 'guest';

export interface ReaderPersona {
    title: string;
    description: string;
    archetype: string;
}

export interface PhysicalBook {
    id: string;
    title: string;
    author: string;
    spineColor?: string;
    height?: number;
    dateAdded: string;
}

export interface Shelf {
    id: string;
    name: string;
    books: PhysicalBook[];
}

export interface UserProfile {
  id: string;
  email?: string;
  provider: AuthProvider;
  name: string;
  level: number;
  xp: number;
  booksRead: string[];
  wishlist: string[];
  currentTitle: string;
  currentBookDetails?: BookDetails;
  avatar?: string;
  visitedLocations: VisitedLocation[];
  achievements: Achievement[];
  quizHistory: QuizResult[];
  readerDna?: string; // SVG string for the generative art
  lastSynced?: string;
  streak: Streak;
  activeChallenges: Challenge[];
  shelves?: Shelf[];
  preferences?: {
      genres: string[];
      yearlyGoal: number;
      favoriteBook: string;
  };
  persona?: ReaderPersona;
  settings?: AppSettings;
}

export interface BookReview {
  source: string;
  rating: string;
  date: string;
  snippet: string;
}

export interface ReviewResult {
  reviews: BookReview[];
  groundingLinks: { title: string; uri: string }[];
}

export interface Character {
  name: string;
  role: string;
  personality: string;
}

export interface FilmAdaptation {
  title: string;
  year: string;
  type: 'Movie' | 'TV Series' | 'Miniseries';
  director: string;
  mainCast: string;
  platforms: string;
}

/* CONNECTIONS GAME TYPES */
export interface ConnectionGroup {
  category: string;
  items: string[];
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'Tricky';
}

export interface ConnectionsGameData {
  groups: ConnectionGroup[];
}

/* NEW GAME TYPES */
export interface ShowdownPair {
    charA: string;
    bookA: string;
    charB: string;
    bookB: string;
    question: string; // e.g. "Who is the better villain?"
}

export interface BlindBook {
    title: string;
    author: string;
    synopsis: string;
    tags: string[];
    coverUrl?: string; // Hidden until revealed
}

export interface MatchmakerScenario {
    id: string;
    charA: string;
    bookA: string;
    charB: string;
    bookB: string;
    scenario: string;
    votes: number;
}

export interface ShelfieGameData {
    books: string[];
    question: string;
    optionA: string;
    optionB: string;
    correctOption: 'A' | 'B';
    reasoning: string;
}

export type VisibilityScope = 'private' | 'friends' | 'curators' | 'public';

export interface MarginaliaNote {
    id: string;
    userId: string;
    userName: string;
    userAvatar: string;
    bookTitle: string;
    chapter: string;
    text: string;
    date: string;
    visibility: VisibilityScope;
    reactions: number;
}

export interface Friend {
    id: string;
    name: string;
    avatar: string;
    type: 'friend' | 'curator';
}

export type AtlasCategory =
  | 'setting'
  | 'author'
  | 'landmark'
  | 'library'
  | 'bookstore'
  | 'archive'
  | 'adaptation';

export type VerificationStatus = 'verified' | 'public_domain' | 'openstreetmap' | 'community' | 'illustrative' | 'ai_generated';

export interface AtlasLocationRecord {
  id: string;
  name: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  category: AtlasCategory;
  era: string;
  movement?: string;
  summary: string;
  connectedBooks: string[];
  connectedAuthors: string[];
  address?: string;
  website?: string;
  openingHours?: string;
  accessibility?: string;
  source: string;
  verification: VerificationStatus;
  lastVerified: string;
}

export interface ReadingTogetherPulse {
  id: string;
  city: string;
  country: string;
  latitude: number;
  longitude: number;
  bookTitle: string;
  author: string;
  activeReaders: number;
  completedReaders: number;
  clubName?: string;
  note: string;
}

export interface TimelineEra {
  id: string;
  label: string;
  span: string;
  startYear: number;
  endYear: number;
  color: string;
  summary: string;
  movements: string[];
  historicalEvents: { year: number; event: string }[];
  keyWorks: { year: number; title: string; author: string; city: string; lat: number; lng: number }[];
  culturalShifts: string[];
}

export interface HeritageEntry {
  id: string;
  name: string;
  category: 'forgotten_author' | 'translator' | 'small_library' | 'endangered_tradition' | 'independent_shop';
  era: string;
  region: string;
  title: string;
  story: string;
  notableWork?: string;
  source: string;
  verification: VerificationStatus;
}

export interface CuratedAdaptation {
  bookTitle: string;
  author: string;
  publishedYear: string;
  summary: string;
  source: string;
  adaptations: {
    title: string;
    year: string;
    type: 'Movie' | 'TV Series' | 'Miniseries' | 'Theatre' | 'Documentary';
    director: string;
    screenwriter: string;
    mainCast: string;
    keyDifferences: string;
    reception: string;
    platforms: string;
  }[];
}
