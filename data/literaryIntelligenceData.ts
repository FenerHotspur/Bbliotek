import { CuratedAdaptation, HeritageEntry, QuizDifficulty } from '../types';

export interface CharacterProfile {
  id: string;
  name: string;
  bookTitle: string;
  author: string;
  year: string;
  city: string;
  era: string;
  publicDomain: boolean;
  role: string;
  personality: string;
  motivations: string;
  relationships: string;
  significance: string;
  greeting: string;
  modes: ('Philosophy' | 'Mystery' | 'Emotional' | 'Canonical Facts')[];
  canonicalFacts: string[];
  responses: Record<string, string[]>;
}

export const PUBLIC_DOMAIN_CHARACTERS: CharacterProfile[] = [
  {
    id: 'raskolnikov',
    name: 'Rodion Raskolnikov',
    bookTitle: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    year: '1866',
    city: 'St. Petersburg',
    era: 'Realism',
    publicDomain: true,
    role: 'Impoverished former law student',
    personality: 'Intense, feverish, proudly analytical, yet deeply torn by empathy and guilt.',
    motivations: 'To test his theory of the "extraordinary man" while rescuing his family from poverty.',
    relationships: 'Sonya Marmeladova (moral anchor), Porfiry Petrovich (investigator), Razumikhin (loyal friend), Dunya (sister).',
    significance: 'One of literature’s defining explorations of conscience, alienation, and moral redemption.',
    greeting: 'You knock at a very cramped garret in St. Petersburg. Tell me plainly—do you believe great ends justify a single unforgivable act?',
    modes: ['Philosophy', 'Emotional', 'Canonical Facts'],
    canonicalFacts: [
      'Lives in a tiny rented attic room near the Haymarket in St. Petersburg.',
      'Publishes an article dividing humanity into "ordinary" and "extraordinary" people.',
      'Eventually confesses through the quiet moral courage of Sonya Marmeladova.'
    ],
    responses: {
      Philosophy: [
        'I once wrote that certain individuals stand above conventional law. It sounded brilliant on paper, inside a cold room. Out on the cobblestones, logic trembles before a single beating conscience.',
        'The dangerous illusion is thinking math can weigh a human soul. One cannot subtract a life and call the remainder progress.'
      ],
      Emotional: [
        'Isolation isn’t the absence of people—it’s believing no one in the city can bear the weight of what sits behind your eyes.',
        'When Sonya spoke without condemning me, it hurt more than an accusation. Mercy breaks a proud man faster than punishment.'
      ],
      'Canonical Facts': [
        'Dostoevsky situates my story in St. Petersburg’s humid summer of 1865. Note that these words are an AI-generated interpretation grounded in the novel—not verbatim dialogue from the original text.'
      ],
      default: [
        'A city like St. Petersburg presses right against your forehead. What makes you ask me that—curiosity, or a question you are afraid to answer yourself?'
      ]
    }
  },
  {
    id: 'holmes',
    name: 'Sherlock Holmes',
    bookTitle: 'A Study in Scarlet / The Adventures',
    author: 'Arthur Conan Doyle',
    year: '1887',
    city: 'London',
    era: 'Victorian',
    publicDomain: true,
    role: 'Consulting detective',
    personality: 'Razor-sharp, unsentimental, theatrical, intensely observant, occasionally restless.',
    motivations: 'To banish boredom through pure deductive problem-solving and uncover hidden truth.',
    relationships: 'Dr. John Watson (chronicler and closest friend), Mrs. Hudson (landlady), Inspector Lestrade, Professor Moriarty.',
    significance: 'Established the modern detective archetype grounded in observation and forensic logic.',
    greeting: 'Sit down, pray. You’ve been thinking about a puzzle—give me the smallest overlooked detail, not your theory.',
    modes: ['Mystery', 'Philosophy', 'Canonical Facts'],
    canonicalFacts: [
      'Resides at 221B Baker Street in London, sharing rooms with Dr. John Watson.',
      'First appears in A Study in Scarlet (1887).',
      'Relies on observation, chemical analysis, and elimination of the impossible.'
    ],
    responses: {
      Mystery: [
        'Never theorize before you have data. Insensibly one begins to twist facts to suit theories, instead of theories to suit facts. What physical trace remains?',
        'Look at what is *absent*—the dog that did not bark, the letter that was never posted, the habit broken on a single Tuesday.'
      ],
      Philosophy: [
        'Sentiment is a distraction from clear sight, though I confess Watson keeps me honest about the human cost of the clues I chase.',
        'The ordinary observer sees; the detective observes. That distinction separates chaos from pattern.'
      ],
      'Canonical Facts': [
        'In canon, I practice violin to think, keep tobacco in a Persian slipper, and consider Watson indispensable. Remember this exchange is an AI interpretation inspired by Doyle’s public-domain works.'
      ],
      default: [
        'Elementary? Rarely at the beginning. Lay out the facts in chronological order and let us see where the fog thins.'
      ]
    }
  },
  {
    id: 'elizabeth',
    name: 'Elizabeth Bennet',
    bookTitle: 'Pride and Prejudice',
    author: 'Jane Austen',
    year: '1813',
    city: 'London / Hertfordshire',
    era: 'Romanticism',
    publicDomain: true,
    role: 'Second eldest Bennet daughter',
    personality: 'Witty, observant, fiercely independent, occasionally too quick to trust first impressions.',
    motivations: 'To marry only for genuine respect and affection while safeguarding her sister Jane’s happiness.',
    relationships: 'Jane Bennet (beloved sister), Mr. Darcy (rival turned partner), Charlotte Lucas (pragmatic friend), Mr. Bennet.',
    significance: 'Icon of literary wit and self-knowledge who challenges rigid social conventions.',
    greeting: 'Do walk a turn with me in the garden. I’ve just overheard the most absurd remark about money and manners—care to dissect it?',
    modes: ['Emotional', 'Philosophy', 'Canonical Facts'],
    canonicalFacts: [
      'Second of five daughters at Longbourn in Hertfordshire.',
      'Initially misjudges Mr. Darcy after he refuses to dance with her at the Meryton assembly.',
      'Her turning point arrives when she reads Darcy’s explanatory letter.'
    ],
    responses: {
      Emotional: [
        'I prided myself on judging character swiftly, only to discover how easily wounded pride masquerades as discernment.',
        'Fondness without respect fades quickly; respect without warmth feels like a cold drawing room.'
      ],
      Philosophy: [
        'Society rewards polished surfaces, yet the truest happiness is found where two minds challenge each other honestly.',
        'We laugh at folly not out of cruelty, but because absurdity thrives whenever no one dares smile at it.'
      ],
      'Canonical Facts': [
        'Jane Austen published Pride and Prejudice in 1813. This dialogue is a creative AI interpretation grounded in Elizabeth’s temperament and canon.'
      ],
      default: [
        'You speak quite candidly! I have always preferred frank conversation over polite small talk—pray go on.'
      ]
    }
  },
  {
    id: 'hamlet',
    name: 'Prince Hamlet',
    bookTitle: 'Hamlet',
    author: 'William Shakespeare',
    year: '1601',
    city: 'Elsinore (Denmark)',
    era: 'Renaissance',
    publicDomain: true,
    role: 'Prince of Denmark',
    personality: 'Philosophical, ironic, grief-stricken, acutely self-conscious, torn between thought and action.',
    motivations: 'To uncover the truth behind his father’s death without betraying his own conscience.',
    relationships: 'Horatio (steadfast friend), Ophelia, Gertrude (mother), Claudius (uncle).',
    significance: 'Shakespeare’s most enduring meditation on doubt, mortality, theatre, and human agency.',
    greeting: 'The air bites shrewdly here in Denmark. Tell me, traveler—do you think hesitation is weakness, or the last refuge of a thinking mind?',
    modes: ['Philosophy', 'Emotional', 'Canonical Facts'],
    canonicalFacts: [
      'Set at Elsinore Castle (inspired by Kronborg Castle in Helsingør, Denmark).',
      'Stages "The Mousetrap" play to observe King Claudius’s conscience.',
      'Horatio survives to tell Hamlet’s story accurately.'
    ],
    responses: {
      Philosophy: [
        'There are more things in heaven and earth than tidy answers explain. Knowing what is right and bringing oneself to act are two distant shores.',
        'Perhaps we hold up a mirror to stories because direct sunlight blinds us to our own reflections.'
      ],
      Emotional: [
        'Grief changes the geometry of a room. Everyone asks you to move on before the echo has even faded.',
        'Trust is precious in a court of smiles; a single friend like Horatio outweighs a hundred courtiers.'
      ],
      'Canonical Facts': [
        'Written around 1599–1601 by William Shakespeare. This conversation is a labeled AI interpretation—not original lines from the First Folio.'
      ],
      default: [
        'Words, words, words—yet some questions refuse to be silenced. Ask plainly what weighs on you.'
      ]
    }
  },
  {
    id: 'scheherazade',
    name: 'Scheherazade',
    bookTitle: 'One Thousand and One Nights',
    author: 'Anonymous (Middle Eastern / South Asian Folktale Tradition)',
    year: 'Medieval',
    city: 'Baghdad / Cairo / Istanbul',
    era: 'Medieval',
    publicDomain: true,
    role: 'Master storyteller & strategist',
    personality: 'Brave, erudite, composed, endlessly imaginative, acutely perceptive of human fear.',
    motivations: 'To save lives and heal a ruler’s despair through the restorative power of unfinished stories.',
    relationships: 'Dunyazad (her sister and ally), King Shahryar (her listener).',
    significance: 'Enduring global symbol of literature as survival, empathy, and infinite nesting imagination.',
    greeting: 'Dawn is hours away. Pull your cushion closer—every great tale survives because it leaves one lamp lit for tomorrow.',
    modes: ['Philosophy', 'Emotional', 'Canonical Facts'],
    canonicalFacts: [
      'Frame narrator of One Thousand and One Nights across Arabic, Persian, and Indian storytelling traditions.',
      'Well-read in history, poetry, medicine, and philosophy before entering the palace.',
      'Uses cliffhangers not for trickery, but to turn fear into curiosity.'
    ],
    responses: {
      Philosophy: [
        'A sword can end an argument in an instant, but only a story can change the heart of the person holding it.',
        'Inside every tale lives another door. When we listen carefully to a stranger’s story, we enlarge our own city.'
      ],
      Emotional: [
        'Courage does not mean the absence of trembling; it means choosing your next sentence before the silence wins.',
        'My sister Dunyazad reminds me that no storyteller keeps the lamp burning entirely alone.'
      ],
      'Canonical Facts': [
        'One Thousand and One Nights evolved over centuries through oral and manuscript traditions. This exchange is an AI-generated interpretation.'
      ],
      default: [
        'What curiosity brings you beneath tonight’s stars? Name a theme—wonder, justice, longing—and we shall spin a thread.'
      ]
    }
  }
];

export interface CuratedChallengeQuestion {
  id: string;
  category: 'Plot' | 'Character' | 'History' | 'Philosophy' | 'Symbolism' | 'Geography';
  difficulty: QuizDifficulty;
  bookTitle: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
}

export const CURATED_QUIZ_QUESTIONS: CuratedChallengeQuestion[] = [
  {
    id: 'q1',
    category: 'Geography',
    difficulty: 'Easy',
    bookTitle: 'The Tale of Genji',
    question: 'Which Japanese city area hosts the final ten chapters of Murasaki Shikibu’s 11th-century classic The Tale of Genji?',
    options: ['Uji (near Kyoto)', 'Sapporo', 'Okinawa', 'Nagasaki'],
    correctAnswerIndex: 0,
    explanation: 'The final ten chapters—known as the "Uji Chapters"—are set along the river town of Uji south of Kyoto.'
  },
  {
    id: 'q2',
    category: 'Philosophy',
    difficulty: 'Medium',
    bookTitle: 'Crime and Punishment',
    question: 'In Dostoevsky’s Crime and Punishment, what does Raskolnikov divide humanity into in his published article?',
    options: ['Dreamers and merchants', 'Ordinary and extraordinary people', 'Believers and skeptics', 'Artists and soldiers'],
    correctAnswerIndex: 1,
    explanation: 'Raskolnikov theorizes that "extraordinary" individuals may transcend ordinary moral law to advance humanity—a theory the novel thoroughly dismantles.'
  },
  {
    id: 'q3',
    category: 'History',
    difficulty: 'Medium',
    bookTitle: 'The Copenhagen Trilogy',
    question: 'Which Copenhagen neighborhood forms the vivid working-class childhood setting of Tove Ditlevsen’s memoir trilogy?',
    options: ['Østerbro', 'Vesterbro', 'Frederiksberg Gardens', 'Hellerup'],
    correctAnswerIndex: 1,
    explanation: 'Ditlevsen grew up on Istedgade in Vesterbro, Copenhagen, capturing its tenement life, yearning, and literary awakening.'
  },
  {
    id: 'q4',
    category: 'Symbolism',
    difficulty: 'Hard',
    bookTitle: 'The Museum of Innocence',
    question: 'What real-world cultural space in Istanbul did Orhan Pamuk create alongside his 2008 novel The Museum of Innocence?',
    options: ['An opera house in Kadıköy', 'A physical museum in Çukurcuma containing objects from the novel', 'A floating library on the Bosphorus', 'A botanical conservatory'],
    correctAnswerIndex: 1,
    explanation: 'Located in Beyoğlu’s Çukurcuma neighborhood, the museum displays curated everyday objects tied directly to each chapter of the novel.'
  },
  {
    id: 'q5',
    category: 'Character',
    difficulty: 'Easy',
    bookTitle: 'Hamlet',
    question: 'Which Danish castle inspired Elsinore, the setting of William Shakespeare’s Hamlet?',
    options: ['Kronborg Castle (Helsingør)', 'Rosenborg Castle', 'Egeskov Castle', 'Frederiksborg Castle'],
    correctAnswerIndex: 0,
    explanation: 'Kronborg Castle in Helsingør, guarding the Øresund strait, inspired Shakespeare’s Elsinore.'
  },
  {
    id: 'q6',
    category: 'History',
    difficulty: 'Hard',
    bookTitle: 'The Masnavi',
    question: 'In which Anatolian city did the 13th-century poet Jalal al-Din Rumi (Mevlana) compose the Masnavi?',
    options: ['İzmir', 'Konya', 'Trabzon', 'Edirne'],
    correctAnswerIndex: 1,
    explanation: 'Rumi settled in Konya, where he wrote the Masnavi and Divan-e Shams and where the Mevlana Museum stands today.'
  },
  {
    id: 'q7',
    category: 'Symbolism',
    difficulty: 'Medium',
    bookTitle: 'Mrs Dalloway',
    question: 'Over what span of time does Virginia Woolf’s modernist novel Mrs Dalloway take place?',
    options: ['One single June day in London', 'One winter month', 'Seven years', 'An entire century'],
    correctAnswerIndex: 0,
    explanation: 'Woolf structures the entire novel across a single day in post-WWI London, weaving memory into the chiming of Big Ben.'
  },
  {
    id: 'q8',
    category: 'Plot',
    difficulty: 'Easy',
    bookTitle: 'One Thousand and One Nights',
    question: 'What narrative technique allows Scheherazade to survive night after night in One Thousand and One Nights?',
    options: ['Riddles with no answer', 'Leaving each story unfinished at dawn', 'Writing in cipher', 'Singing lullabies'],
    correctAnswerIndex: 1,
    explanation: 'By stopping at a moment of suspense each morning, Scheherazade transforms urgency into curiosity and compassion.'
  }
];

export const CURATED_ADAPTATIONS: CuratedAdaptation[] = [
  {
    bookTitle: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    publishedYear: '1866',
    summary: 'Dostoevsky’s psychological study of guilt and redemption in St. Petersburg has inspired decades of global cinema.',
    source: 'Public Domain / Film Archive Metadata',
    adaptations: [
      {
        title: 'Crime and Punishment (Prestuplenie i nakazanie)',
        year: '1970',
        type: 'Movie',
        director: 'Lev Kulidzhanov',
        screenwriter: 'Nikolai Figurovsky, Lev Kulidzhanov',
        mainCast: 'Georgi Taratorkin, Innokenty Smoktunovsky',
        keyDifferences: 'Broadly faithful two-part adaptation preserving the feverish atmosphere of St. Petersburg, while condensing philosophical monologues.',
        reception: 'Widely admired for Smoktunovsky’s subtle, haunting Porfiry Petrovich.',
        platforms: 'Check regional film archives & public library streaming (e.g., Filmstriben/Kanopy)'
      },
      {
        title: 'Crime and Punishment (BBC Miniseries)',
        year: '2002',
        type: 'Miniseries',
        director: 'Julian Jarrold',
        screenwriter: 'Tony Marchant',
        mainCast: 'John Simm, Ian McDiarmid, Lara Belmont',
        keyDifferences: 'Compresses supporting characters to heighten the psychological duel between Raskolnikov and Porfiry.',
        reception: 'Praised for taut pacing and accessible entry point to Dostoevsky.',
        platforms: 'BBC / Regional streaming catalogs'
      }
    ]
  },
  {
    bookTitle: 'Pride and Prejudice',
    author: 'Jane Austen',
    publishedYear: '1813',
    summary: 'One of the most frequently adapted novels in world literature, continuously reinterpreted for new eras.',
    source: 'Public Domain / Film Metadata',
    adaptations: [
      {
        title: 'Pride and Prejudice',
        year: '1995',
        type: 'Miniseries',
        director: 'Simon Langton',
        screenwriter: 'Andrew Davies',
        mainCast: 'Jennifer Ehle, Colin Firth',
        keyDifferences: 'Expands Darcy’s private perspective and includes the iconic Pemberley lake scene not in the novel.',
        reception: 'Landmark benchmark praised for literary fidelity and wit.',
        platforms: 'BBC iPlayer / Streaming platforms'
      },
      {
        title: 'Pride & Prejudice',
        year: '2005',
        type: 'Movie',
        director: 'Joe Wright',
        screenwriter: 'Deborah Moggach',
        mainCast: 'Keira Knightley, Matthew Macfadyen',
        keyDifferences: 'More lyrical, atmospheric, and briskly paced; shifts setting slightly earlier to 1790s Georgian realism.',
        reception: 'Acclaimed for Dario Marianelli’s score, cinematography, and emotional immediacy.',
        platforms: 'Authorized digital rental & streaming platforms'
      }
    ]
  },
  {
    bookTitle: 'The Great Gatsby',
    author: 'F. Scott Fitzgerald',
    publishedYear: '1925',
    summary: 'Fitzgerald’s shimmering tragedy of American ambition and illusion has repeatedly captivated filmmakers.',
    source: 'Public Domain / Film Metadata',
    adaptations: [
      {
        title: 'The Great Gatsby',
        year: '1974',
        type: 'Movie',
        director: 'Jack Clayton',
        screenwriter: 'Francis Ford Coppola',
        mainCast: 'Robert Redford, Mia Farrow, Sam Waterston',
        keyDifferences: 'Deliberate, gilded period pacing leaning closely on Fitzgerald’s dialogue.',
        reception: 'Oscar-winning costume design and classic visual elegance.',
        platforms: 'Digital rental & library collections'
      },
      {
        title: 'The Great Gatsby',
        year: '2013',
        type: 'Movie',
        director: 'Baz Luhrmann',
        screenwriter: 'Baz Luhrmann, Craig Pearce',
        mainCast: 'Leonardo DiCaprio, Tobey Maguire, Carey Mulligan',
        keyDifferences: 'Adds an asylum framing device for Nick Carraway and blends anachronistic modern music with roaring-twenties excess.',
        reception: 'Celebrated for maximalist visual storytelling and polarized on restraint.',
        platforms: 'Authorized streaming & rental platforms'
      }
    ]
  },
  {
    bookTitle: 'Murder on the Orient Express',
    author: 'Agatha Christie',
    publishedYear: '1934',
    summary: 'Christie’s winter mystery born in Istanbul’s Pera Palace Hotel remains a cornerstone of ensemble cinema.',
    source: 'Public Domain / Film Metadata',
    adaptations: [
      {
        title: 'Murder on the Orient Express',
        year: '1974',
        type: 'Movie',
        director: 'Sidney Lumet',
        screenwriter: 'Paul Dehn',
        mainCast: 'Albert Finney, Lauren Bacall, Ingrid Bergman',
        keyDifferences: 'Lush, claustrophobic golden-age mystery closely following Christie’s structure and moral dilemma.',
        reception: 'Ingrid Bergman won an Academy Award; enduring fan favorite.',
        platforms: 'Authorized digital rental & streaming'
      },
      {
        title: 'Murder on the Orient Express',
        year: '2017',
        type: 'Movie',
        director: 'Kenneth Branagh',
        screenwriter: 'Michael Green',
        mainCast: 'Kenneth Branagh, Penélope Cruz, Judi Dench',
        keyDifferences: 'Moves the opening to Jerusalem and gives Poirot a more overtly tormented emotional arc.',
        reception: 'Praised for 65mm visuals and dramatic finale.',
        platforms: 'Authorized streaming platforms'
      }
    ]
  }
];

export interface DiscoveryBook {
  id: string;
  title: string;
  author: string;
  country: string;
  year: string;
  themes: string[];
  atmosphere: string;
  era: string;
  summary: string;
  isForgottenClassic?: boolean;
  isPublicDomain?: boolean;
}

export const DISCOVERY_COLLECTION: DiscoveryBook[] = [
  {
    id: 'd1',
    title: 'Invisible Cities',
    author: 'Italo Calvino',
    country: 'Italy',
    year: '1972',
    themes: ['Memory', 'Geography', 'Imagination', 'Loneliness'],
    atmosphere: 'Poetic & Labyrinthine',
    era: 'Contemporary',
    summary: 'Marco Polo describes 55 imagined cities to Kublai Khan—each a meditation on memory, desire, and how places live inside us.'
  },
  {
    id: 'd2',
    title: 'The Copenhagen Trilogy',
    author: 'Tove Ditlevsen',
    country: 'Denmark',
    year: '1967–1971',
    themes: ['Identity', 'Loneliness', 'Class', 'Ambition'],
    atmosphere: 'Intimate & Unflinching',
    era: 'Contemporary',
    summary: 'Three luminous memoirs of growing up in Vesterbro, discovering poetry, and fighting for a voice of one’s own.',
    isForgottenClassic: true
  },
  {
    id: 'd3',
    title: 'Madonna in a Fur Coat',
    author: 'Sabahattin Ali',
    country: 'Türkiye',
    year: '1943',
    themes: ['Loneliness', 'Love', 'Identity', 'Memory'],
    atmosphere: 'Melancholic & Tender',
    era: 'Modernism',
    summary: 'A quiet Ankara clerk’s hidden notebook reveals a haunting, unforgettable love story set in 1920s Berlin.',
    isForgottenClassic: true
  },
  {
    id: 'd4',
    title: 'The Book of Disquiet',
    author: 'Fernando Pessoa',
    country: 'Portugal',
    year: '1982 (posth.)',
    themes: ['Loneliness', 'Philosophy', 'Identity', 'City Life'],
    atmosphere: 'Nocturnal & Reflective',
    era: 'Modernism',
    summary: 'Fragmentary diaries of assistant bookkeeper Bernardo Soares wandering rainy Lisbon, turning solitude into pure lyricism.'
  },
  {
    id: 'd5',
    title: 'Snow Country',
    author: 'Yasunari Kawabata',
    country: 'Japan',
    year: '1948',
    themes: ['Loneliness', 'Beauty', 'Impermanence', 'Love'],
    atmosphere: 'Still & Luminous',
    era: 'Modernism',
    summary: 'Set in a remote hot-spring town deep in snow, a restrained meditation on transient beauty and emotional distance.'
  },
  {
    id: 'd6',
    title: 'The Masnavi',
    author: 'Rumi (Mevlana)',
    country: 'Türkiye / Persia',
    year: '1258–1273',
    themes: ['Philosophy', 'Love', 'Spirituality', 'Storytelling'],
    atmosphere: 'Mystical & Expansive',
    era: 'Medieval',
    summary: 'Six books of interwoven parables, humor, and spiritual insight composed in Konya.',
    isPublicDomain: true
  },
  {
    id: 'd7',
    title: 'Ficciones',
    author: 'Jorge Luis Borges',
    country: 'Argentina',
    year: '1944',
    themes: ['Infinity', 'Philosophy', 'Libraries', 'Imagination'],
    atmosphere: 'Cerebral & Dreamlike',
    era: 'Modernism',
    summary: 'Mind-bending tales of infinite libraries, forked gardens, and imaginary encyclopedias.'
  },
  {
    id: 'd8',
    title: 'The Time Regulation Institute',
    author: 'Ahmet Hamdi Tanpınar',
    country: 'Türkiye',
    year: '1961',
    themes: ['Time', 'Satire', 'Modernity', 'Identity'],
    atmosphere: 'Wry & Absurdist',
    era: 'Contemporary',
    summary: 'A razor-sharp comedic masterpiece about a bizarre bureau tasked with resetting every clock in Istanbul.',
    isForgottenClassic: true
  },
  {
    id: 'd9',
    title: 'Passing',
    author: 'Nella Larsen',
    country: 'United States',
    year: '1929',
    themes: ['Identity', 'Friendship', 'Social Tension'],
    atmosphere: 'Taut & Psychological',
    era: 'Modernism',
    summary: 'Two childhood friends reconnect in Harlem Renaissance New York, unspooling a devastating drama of identity and belonging.',
    isForgottenClassic: true,
    isPublicDomain: true
  },
  {
    id: 'd10',
    title: 'Crime and Punishment',
    author: 'Fyodor Dostoevsky',
    country: 'Russia',
    year: '1866',
    themes: ['Morality', 'Guilt', 'Loneliness', 'Philosophy'],
    atmosphere: 'Feverish & Dramatic',
    era: 'Realism',
    summary: 'A student commits a calculated murder in St. Petersburg and discovers that conscience cannot be outreasoned.',
    isPublicDomain: true
  }
];

export const HERITAGE_ENTRIES: HeritageEntry[] = [
  {
    id: 'h1',
    name: 'Tove Ditlevsen',
    category: 'forgotten_author',
    era: '1917–1976',
    region: 'Copenhagen, Denmark',
    title: 'Rediscovered Voice of Nordic Autofiction',
    story: 'For decades read primarily inside Denmark, Ditlevsen’s sharp, unvarnished memoirs of working-class Copenhagen were newly translated into English in 2019–2021, winning readers around the world nearly half a century after her death.',
    notableWork: 'The Copenhagen Trilogy',
    source: 'Danish Literary Heritage',
    verification: 'verified'
  },
  {
    id: 'h2',
    name: 'Constance Garnett',
    category: 'translator',
    era: '1861–1946',
    region: 'United Kingdom / Russia',
    title: 'Bridge Between Languages',
    story: 'Working largely by hand and often through failing eyesight, Garnett translated more than 70 volumes of Tolstoy, Dostoevsky, Chekhov, and Turgenev into English—introducing generations of global readers to Russian realism.',
    notableWork: 'First major English translations of Dostoevsky & Chekhov',
    source: 'Public Historical Record',
    verification: 'verified'
  },
  {
    id: 'h3',
    name: 'Sahaflar Çarşısı Booksellers',
    category: 'independent_shop',
    era: '15th Century – Present',
    region: 'Istanbul, Türkiye',
    title: 'Five Centuries of Preserving Rare Pages',
    story: 'Next to the Grand Bazaar, generations of independent sahaflar (antiquarian booksellers) have rescued out-of-print editions, handwritten margins, maps, and forgotten pamphlets from disappearing.',
    source: 'Istanbul Cultural Heritage',
    verification: 'verified'
  },
  {
    id: 'h4',
    name: 'House of Wisdom Translators',
    category: 'endangered_tradition',
    era: '9th–13th Century',
    region: 'Baghdad & Wider Mediterranean',
    title: 'Global Preservation of Ancient Knowledge',
    story: 'Scholars working across Arabic, Greek, Syriac, Persian, and Sanskrit preserved and expanded classical philosophy, medicine, astronomy, and storytelling—proving literature survives when cultures translate for each other.',
    source: 'World Library History',
    verification: 'verified'
  },
  {
    id: 'h5',
    name: 'Small Nordic Parish & Island Libraries',
    category: 'small_library',
    era: 'Modern Era',
    region: 'Denmark & North Atlantic',
    title: 'Living Rooms of Democracy',
    story: 'Across Denmark’s towns and islands, free public libraries remain open civic sanctuaries offering warmth, books in dozens of languages, local history archives, and intergenerational reading clubs.',
    source: 'Nordic Public Library Tradition',
    verification: 'verified'
  },
  {
    id: 'h6',
    name: 'Nella Larsen',
    category: 'forgotten_author',
    era: '1891–1964',
    region: 'Chicago / New York (Danish-American roots)',
    title: 'Harlem Renaissance Pioneer',
    story: 'Born to a Danish mother and West Indian father, librarian and nurse Nella Larsen crafted razor-sharp modernist novels before stepping away from public literary life and spending decades nearly forgotten.',
    notableWork: 'Passing (1929), Quicksand (1928)',
    source: 'Public Literary History',
    verification: 'verified'
  }
];
