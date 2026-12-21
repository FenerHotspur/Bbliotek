import { TimelineEra } from '../types';

export const LITERARY_TIMELINE: TimelineEra[] = [
  {
    id: 'ancient',
    label: 'Ancient Literature',
    span: '2100 BCE – 500 CE',
    startYear: -2100,
    endYear: 500,
    color: '#C9A45C',
    summary: 'Oral epics crystallized into clay tablets, papyrus scrolls, and bamboo slips—forging humanity’s earliest questions on mortality, heroism, justice, and memory.',
    movements: ['Epic Poetry', 'Classical Tragedy', 'Wisdom Literature', 'Philosophical Dialogue'],
    historicalEvents: [
      { year: -2100, event: 'Earliest Sumerian poems of Gilgamesh inscribed in cuneiform.' },
      { year: -285, event: 'Founding of the Great Library of Alexandria in Egypt.' },
      { year: -100, event: 'Expansion of the Silk Road accelerates cross-cultural storytelling.' }
    ],
    keyWorks: [
      { year: -2100, title: 'Epic of Gilgamesh', author: 'Anonymous', city: 'Alexandria', lat: 31.2089, lng: 29.9092 },
      { year: -750, title: 'The Odyssey', author: 'Homer', city: 'Istanbul', lat: 41.0117, lng: 28.9675 },
      { year: -429, title: 'Oedipus Rex', author: 'Sophocles', city: 'Istanbul', lat: 41.0117, lng: 28.9675 }
    ],
    culturalShifts: ['Invention of writing systems', 'Transition from oral bards to inscribed libraries']
  },
  {
    id: 'medieval',
    label: 'Medieval Literature',
    span: '500 – 1450',
    startYear: 500,
    endYear: 1450,
    color: '#B88B4A',
    summary: 'Illuminated manuscripts, Sufi mystical poetry, Japanese court fiction, and vernacular epics bridged sacred devotion with vivid human interiority.',
    movements: ['Heian Court Fiction', 'Sufi Poetry', 'Chivalric Romance', 'Vernacular Epic'],
    historicalEvents: [
      { year: 1008, event: 'Murasaki Shikibu writes The Tale of Genji in Heian Japan.' },
      { year: 1258, event: 'Rumi begins composing the Masnavi in Konya, Anatolia.' },
      { year: 1440, event: 'Gutenberg introduces movable-type printing in Europe.' }
    ],
    keyWorks: [
      { year: 1010, title: 'The Tale of Genji', author: 'Murasaki Shikibu', city: 'Kyoto', lat: 34.8893, lng: 135.8058 },
      { year: 1273, title: 'The Masnavi', author: 'Rumi (Mevlana)', city: 'Konya', lat: 37.8707, lng: 32.5050 },
      { year: 1320, title: 'Divine Comedy', author: 'Dante Alighieri', city: 'Paris', lat: 48.8566, lng: 2.3522 }
    ],
    culturalShifts: ['Rise of vernacular languages', 'Monastic and House of Wisdom translation movements']
  },
  {
    id: 'renaissance',
    label: 'Renaissance',
    span: '1450 – 1660',
    startYear: 1450,
    endYear: 1660,
    color: '#D4AF6A',
    summary: 'Print democratized reading while theatre, humanism, and early novels questioned power, illusion, and what it means to be a self-aware individual.',
    movements: ['Humanism', 'Elizabethan Drama', 'Early Picaresque Novel'],
    historicalEvents: [
      { year: 1599, event: 'Opening of the Globe Theatre in London.' },
      { year: 1605, event: 'Publication of Don Quixote Part I in Madrid.' },
      { year: 1623, event: 'Shakespeare’s First Folio preserved for future generations.' }
    ],
    keyWorks: [
      { year: 1601, title: 'Hamlet', author: 'William Shakespeare', city: 'London', lat: 51.5299, lng: -0.1277 },
      { year: 1605, title: 'Don Quixote', author: 'Miguel de Cervantes', city: 'Paris', lat: 48.8526, lng: 2.3471 }
    ],
    culturalShifts: ['Mass book printing', 'Birth of the modern psychological novel']
  },
  {
    id: 'enlightenment',
    label: 'Enlightenment',
    span: '1660 – 1798',
    startYear: 1660,
    endYear: 1798,
    color: '#8FA6C8',
    summary: 'Coffeehouses, encyclopedias, satire, and epistolary novels championed reason, public debate, and the birth of modern public libraries.',
    movements: ['Satire', 'Epistolary Novel', 'Philosophical Essay'],
    historicalEvents: [
      { year: 1751, event: 'First volume of Diderot’s Encyclopédie appears in Paris.' },
      { year: 1776, event: 'Expanding public literacy and lending libraries across Europe.' }
    ],
    keyWorks: [
      { year: 1726, title: 'Gulliver’s Travels', author: 'Jonathan Swift', city: 'Dublin', lat: 53.3438, lng: -6.2546 },
      { year: 1759, title: 'Candide', author: 'Voltaire', city: 'Paris', lat: 48.8675, lng: 2.3382 }
    ],
    culturalShifts: ['Literary salons and coffeehouses', 'Scientific skepticism enters fiction']
  },
  {
    id: 'romanticism',
    label: 'Romanticism & Gothic',
    span: '1798 – 1850',
    startYear: 1798,
    endYear: 1850,
    color: '#9F8EC9',
    summary: 'Emotion, folklore, wild landscapes, and the sublime surged to the foreground alongside Denmark’s Golden Age of fairy tales and existential philosophy.',
    movements: ['Gothic Fiction', 'Danish Golden Age', 'Transcendentalism', 'Fairy Tale Revival'],
    historicalEvents: [
      { year: 1818, event: 'Mary Shelley publishes Frankenstein at age 20.' },
      { year: 1835, event: 'Hans Christian Andersen publishes his first book of fairy tales in Copenhagen.' },
      { year: 1843, event: 'Søren Kierkegaard publishes Either/Or and Fear and Trembling.' }
    ],
    keyWorks: [
      { year: 1813, title: 'Pride and Prejudice', author: 'Jane Austen', city: 'London', lat: 51.5237, lng: -0.1169 },
      { year: 1837, title: 'The Little Mermaid', author: 'Hans Christian Andersen', city: 'Copenhagen', lat: 55.6798, lng: 12.5906 },
      { year: 1843, title: 'Either/Or', author: 'Søren Kierkegaard', city: 'Copenhagen', lat: 55.6736, lng: 12.5825 }
    ],
    culturalShifts: ['Folklore elevated to high literature', 'Sublime nature as psychological mirror']
  },
  {
    id: 'realism',
    label: 'Realism & Naturalism',
    span: '1850 – 1900',
    startYear: 1850,
    endYear: 1900,
    color: '#7EA8BE',
    summary: 'Serialized urban novels confronted industrialization, poverty, moral psychology, and social class across London, St. Petersburg, Paris, and Scandinavia.',
    movements: ['Psychological Realism', 'Social Realism', 'Detective Fiction'],
    historicalEvents: [
      { year: 1866, event: 'Dostoevsky publishes Crime and Punishment in St. Petersburg.' },
      { year: 1879, event: 'Henrik Ibsen premieres A Doll’s House in Copenhagen.' },
      { year: 1887, event: 'Sherlock Holmes debuts in A Study in Scarlet.' }
    ],
    keyWorks: [
      { year: 1861, title: 'Great Expectations', author: 'Charles Dickens', city: 'London', lat: 51.5237, lng: -0.1169 },
      { year: 1866, title: 'Crime and Punishment', author: 'Fyodor Dostoevsky', city: 'St. Petersburg', lat: 59.9271, lng: 30.3508 },
      { year: 1887, title: 'A Study in Scarlet', author: 'Arthur Conan Doyle', city: 'London', lat: 51.5237, lng: -0.1585 }
    ],
    culturalShifts: ['Serialized magazine novels', 'Unflinching study of conscience and urban life']
  },
  {
    id: 'modernism',
    label: 'Modernism',
    span: '1900 – 1945',
    startYear: 1900,
    endYear: 1945,
    color: '#C97B63',
    summary: 'Writers fractured linear time and experimented with stream of consciousness, absurdity, and memory in the wake of rapid urban change and global wars.',
    movements: ['Stream of Consciousness', 'Absurdism', 'Lost Generation', 'Bloomsbury Group'],
    historicalEvents: [
      { year: 1922, event: 'James Joyce’s Ulysses published in Paris.' },
      { year: 1925, event: 'Virginia Woolf’s Mrs Dalloway and Fitzgerald’s The Great Gatsby appear.' },
      { year: 1943, event: 'Sabahattin Ali publishes Madonna in a Fur Coat in Türkiye.' }
    ],
    keyWorks: [
      { year: 1915, title: 'The Metamorphosis', author: 'Franz Kafka', city: 'Prague', lat: 50.0875, lng: 14.4191 },
      { year: 1925, title: 'Mrs Dalloway', author: 'Virginia Woolf', city: 'London', lat: 51.5245, lng: -0.1306 },
      { year: 1925, title: 'The Great Gatsby', author: 'F. Scott Fitzgerald', city: 'New York', lat: 40.8007, lng: -73.7285 },
      { year: 1943, title: 'Madonna in a Fur Coat', author: 'Sabahattin Ali', city: 'Istanbul', lat: 41.0378, lng: 28.9895 }
    ],
    culturalShifts: ['Experimental interior monologue', 'Cross-border expatriate literary salons']
  },
  {
    id: 'contemporary',
    label: 'Global Contemporary',
    span: '1945 – Present',
    startYear: 1945,
    endYear: 2026,
    color: '#5EC2B7',
    summary: 'World literature expands across continents and media—blending autofiction, magical realism, metafiction, digital archives, and global reader communities.',
    movements: ['Magical Realism', 'Postmodernism', 'Autofiction', 'Digital Literature'],
    historicalEvents: [
      { year: 1967, event: 'Tove Ditlevsen completes the first volume of The Copenhagen Trilogy.' },
      { year: 1972, event: 'Italo Calvino publishes Invisible Cities.' },
      { year: 2006, event: 'Orhan Pamuk awarded the Nobel Prize in Literature.' }
    ],
    keyWorks: [
      { year: 1956, title: 'Ficciones (English ed.)', author: 'Jorge Luis Borges', city: 'Buenos Aires', lat: -34.5959, lng: -58.3943 },
      { year: 1971, title: 'The Copenhagen Trilogy', author: 'Tove Ditlevsen', city: 'Copenhagen', lat: 55.6675, lng: 12.5515 },
      { year: 2008, title: 'The Museum of Innocence', author: 'Orhan Pamuk', city: 'Istanbul', lat: 41.0315, lng: 28.9799 }
    ],
    culturalShifts: ['Translated global classics', 'Open digital libraries and living literary atlases']
  }
];
