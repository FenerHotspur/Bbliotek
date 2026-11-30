
import { Type } from "@google/genai";
import { getAI } from "./aiClient";
import { 
  QuizQuestion, 
  BookLocation, 
  Library, 
  BookDetails, 
  QuizDifficulty, 
  Language, 
  ReviewResult, 
  Character, 
  FilmAdaptation, 
  PlaceType, 
  ConnectionsGameData, 
  ShowdownPair, 
  BlindBook, 
  MatchmakerScenario, 
  RealWorldLocationInfo, 
  ReaderPersona, 
  ShelfieGameData, 
  PhysicalBook 
} from "../types";

const getLanguageName = (lang: Language) => {
  switch (lang) {
    case 'tr': return 'Turkish';
    case 'da': return 'Danish';
    default: return 'English';
  }
};

const cleanJSON = (text: string) => {
  if (!text) return "";
  let cleaned = text.replace(/```[\w]*\n?/g, '').replace(/```/g, '').trim();
  const firstOpenBrace = cleaned.indexOf('{');
  const firstOpenBracket = cleaned.indexOf('[');
  let startIndex = -1;
  if (firstOpenBrace !== -1 && firstOpenBracket !== -1) {
    startIndex = Math.min(firstOpenBrace, firstOpenBracket);
  } else if (firstOpenBrace !== -1) {
    startIndex = firstOpenBrace;
  } else {
    startIndex = firstOpenBracket;
  }
  if (startIndex === -1) return "{}";
  const lastCloseBrace = cleaned.lastIndexOf('}');
  const lastCloseBracket = cleaned.lastIndexOf(']');
  const endIndex = Math.max(lastCloseBrace, lastCloseBracket);
  if (endIndex === -1) return cleaned.substring(startIndex).trim();
  return cleaned.substring(startIndex, endIndex + 1);
};

export const generateBookQuiz = async (bookTitle: string, difficulty: QuizDifficulty, language: Language): Promise<QuizQuestion[]> => {
  const ai = getAI();
  try {
    const prompt = `Generate a quiz with exactly 3 multiple-choice questions about the book "${bookTitle}".
    Difficulty Level: ${difficulty}. Language: ${getLanguageName(language)}.`;

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              question: { type: Type.STRING },
              options: { type: Type.ARRAY, items: { type: Type.STRING } },
              correctAnswerIndex: { type: Type.NUMBER }
            },
            required: ["question", "options", "correctAnswerIndex"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    console.error("Quiz generation error:", error);
    return [];
  }
};

export const extractBookLocations = async (bookTitle: string, language: Language): Promise<BookLocation[]> => {
  const ai = getAI();
  try {
    const prompt = `Identify 3-5 real-world locations significant to "${bookTitle}". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              locationName: { type: Type.STRING },
              latitude: { type: Type.NUMBER },
              longitude: { type: Type.NUMBER },
              description: { type: Type.STRING },
              locationType: { type: Type.STRING }
            },
            required: ["locationName", "latitude", "longitude", "description", "locationType"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (error) {
    return [];
  }
};

export const enrichLocationWithMaps = async (locationName: string, language: Language): Promise<RealWorldLocationInfo> => {
  const ai = getAI();
  try {
    const prompt = `Find location details for "${locationName}". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: { tools: [{googleMaps: {}}] }
    });
    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    let mapsUri = undefined;
    if (chunks && chunks.length > 0) {
      const mapData = (chunks[0] as any).maps; 
      if (mapData) mapsUri = mapData.uri;
      else if (chunks[0].web?.uri && chunks[0].web.uri.includes('maps.google')) mapsUri = chunks[0].web.uri;
    }
    return { mapsUri }; 
  } catch (e) {
    return {};
  }
};

export const findNearbyPlaces = async (lat: number, lng: number, type: PlaceType, language: Language): Promise<Library[]> => {
  const ai = getAI();
  try {
    const typeDesc: Record<string, string> = {
      library: 'public libraries',
      bookstore: 'new-book bookstores',
      secondhand: 'secondhand / antiquarian bookshops (sahaf, antikvariat, used book stores)',
      museum: 'literary museums, writers\' houses and book-related museums',
      setting: 'famous literary places',
    };
    const prompt = `Find up to 8 real ${typeDesc[type] || type} near latitude ${lat}, longitude ${lng}, nearest first.
    Reply in ${getLanguageName(language)}. Return ONLY a JSON array, no prose. Each item:
    {"name": string, "address": string, "latitude": number, "longitude": number, "distance": string (e.g. "1.2 km"), "rating": string, "description": string (one short sentence), "mapsUri": string (Google Maps link)}`;
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{googleMaps: {}}],
        toolConfig: { retrievalConfig: { latLng: { latitude: lat, longitude: lng } } },
      },
    });
    const parsed = JSON.parse(cleanJSON(response.text || "[]"));
    return Array.isArray(parsed) ? parsed : (parsed.places || []);
  } catch (error) {
    return [];
  }
};

export const getBookDetails = async (bookTitle: string, language: Language): Promise<BookDetails | null> => {
  const ai = getAI();
  try {
    const prompt = `Get details for book "${bookTitle}". Language: ${getLanguageName(language)}. 
    
    Thematic Music Integration:
    Suggest a Spotify search query that captures the "Atmospheric Soul" of this book.
    - For historical/period pieces, suggest classical composers (e.g., "Mozart for Amadeus", "Bach for The Glass Bead Game").
    - For epic, sci-fi, or thrillers, suggest cinematic scores (e.g., "Hans Zimmer style for Dune", "Neo-Noir Jazz for The Big Sleep").
    - Focus exclusively on Classical or Movie Soundtrack genres.
    - Output only a short search string (max 6 words).`;
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            author: { type: Type.STRING },
            summary: { type: Type.STRING },
            publishedYear: { type: Type.STRING },
            genre: { type: Type.STRING },
            spotifySearchQuery: { 
              type: Type.STRING, 
              description: "A Spotify search query for classical or cinematic music themed after this book." 
            }
          },
          required: ["title", "author", "summary", "publishedYear", "genre", "spotifySearchQuery"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return null; }
};

export type ReviewMode = 'recent' | 'archive';

export const getBookReviews = async (bookTitle: string, language: Language, mode: ReviewMode = 'recent'): Promise<ReviewResult | null> => {
  const ai = getAI();
  try {
    const lang = getLanguageName(language);
    const prompt = mode === 'archive'
      ? `Use Google Search to find how newspapers and magazines reviewed the book "${bookTitle}" when it was FIRST published, plus notable later press reappraisals.
Prefer historical newspaper/magazine reviews (e.g. The New York Times, The Times, The Guardian/Manchester Guardian, Saturday Review, The New Yorker, Le Monde, Cumhuriyet, Milliyet, Politiken, Berlingske, newspaper archives) and include outlets from the author's own country.
Return 4-8 items ordered oldest first. For each: "source" = publication name (and reviewer if known), "date" = publication date or year, "rating" = "N/A" unless the outlet gave a score, "snippet" = 1-2 sentences in ${lang} summarising in your own words what that review said (do not quote at length).
Only include reviews you actually found evidence of.`
      : `Use Google Search to find recent reviews of the book "${bookTitle}" from critics and readers. For each review give source, date, rating and a 1-2 sentence summary in ${lang} written in your own words.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        tools: [{googleSearch: {}}],
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            reviews: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  source: { type: Type.STRING },
                  rating: { type: Type.STRING },
                  date: { type: Type.STRING },
                  snippet: { type: Type.STRING }
                },
                required: ["source", "rating", "date", "snippet"]
              }
            }
          },
          required: ["reviews"]
        }
      }
    });
    
    const data = JSON.parse(response.text || "{}");
    const groundingLinks = response.candidates?.[0]?.groundingMetadata?.groundingChunks?.map(c => ({
      title: c.web?.title || "Source",
      uri: c.web?.uri || "#"
    })) || [];

    return { reviews: data.reviews || [], groundingLinks };
  } catch (e) { return null; }
};

export const getBookCharacters = async (bookTitle: string, language: Language): Promise<Character[]> => {
  const ai = getAI();
  try {
    const prompt = `List 4 main characters from "${bookTitle}". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              name: { type: Type.STRING },
              role: { type: Type.STRING },
              personality: { type: Type.STRING }
            },
            required: ["name", "role", "personality"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};

export const getBookAdaptations = async (bookTitle: string, language: Language): Promise<FilmAdaptation[]> => {
  const ai = getAI();
  try {
    const prompt = `List film/TV adaptations for "${bookTitle}". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              year: { type: Type.STRING },
              type: { type: Type.STRING },
              director: { type: Type.STRING },
              mainCast: { type: Type.STRING },
              platforms: { type: Type.STRING }
            },
            required: ["title", "year", "type", "director", "mainCast", "platforms"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};

export const generateSticker = async (promptText: string): Promise<string | null> => {
  const ai = getAI();
  try {
    const prompt = `Generate a die-cut sticker of ${promptText}. Style: Vector art, white border, vibrant colors, high quality, isolated on white background.`;
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: '1:1' } }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (e) { return null; }
};

export const generateReaderDna = async (books: string[], config: { palette: string, complexity: string }, language: Language): Promise<string | null> => {
  const ai = getAI();
  try {
    const prompt = `Generate an SVG visualization for a reader profile. Books: ${books.join(', ')}. Palette: ${config.palette}. Complexity: ${config.complexity}. Return ONLY SVG code.`;
    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
    const text = response.text || "";
    const svgStart = text.indexOf('<svg');
    const svgEnd = text.lastIndexOf('</svg>');
    if (svgStart !== -1 && svgEnd !== -1) return text.substring(svgStart, svgEnd + 6);
    return null;
  } catch (e) { return null; }
};

export const generateConnectionsGame = async (language: Language): Promise<ConnectionsGameData> => {
  const ai = getAI();
  try {
    const prompt = `Generate a "Connections" game with 4 groups of 4 literary items. Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            groups: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  category: { type: Type.STRING },
                  items: { type: Type.ARRAY, items: { type: Type.STRING } },
                  difficulty: { type: Type.STRING }
                },
                required: ["category", "items", "difficulty"]
              }
            }
          },
          required: ["groups"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return { groups: [] }; }
};

export const generateShowdownPairs = async (language: Language): Promise<ShowdownPair[]> => {
  const ai = getAI();
  try {
    const prompt = `Generate 5 Hypothetical fictional character battles. Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              charA: { type: Type.STRING },
              bookA: { type: Type.STRING },
              charB: { type: Type.STRING },
              bookB: { type: Type.STRING },
              question: { type: Type.STRING }
            },
            required: ["charA", "bookA", "charB", "bookB", "question"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};

export const generateBlindBook = async (language: Language): Promise<BlindBook> => {
  const ai = getAI();
  try {
    const prompt = `Suggest a famous book for a "Blind Date". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            author: { type: Type.STRING },
            synopsis: { type: Type.STRING },
            tags: { type: Type.ARRAY, items: { type: Type.STRING } }
          },
          required: ["title", "author", "synopsis", "tags"]
        }
      }
    });
    const data = JSON.parse(response.text || "{}");
    return { ...data, coverUrl: `https://covers.openlibrary.org/b/id/1-L.jpg` }; 
  } catch (e) { return { title: "Error", author: "Unknown", synopsis: "Could not load.", tags: [] }; }
};

export const generateMatchmakerFeed = async (language: Language): Promise<MatchmakerScenario[]> => {
  const ai = getAI();
  try {
    const prompt = `Generate 3 character pairing scenarios from different books. Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              charA: { type: Type.STRING },
              bookA: { type: Type.STRING },
              charB: { type: Type.STRING },
              bookB: { type: Type.STRING },
              scenario: { type: Type.STRING },
              votes: { type: Type.NUMBER }
            },
            required: ["id", "charA", "bookA", "charB", "bookB", "scenario", "votes"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};

export const generateSixWordPrompt = async (language: Language): Promise<string> => {
  const ai = getAI();
  try {
    const prompt = `Generate a creative writing prompt for a six-word story. Language: ${getLanguageName(language)}. Return text only.`;
    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
    return response.text || "For sale: baby shoes, never worn.";
  } catch (e) { return "For sale: baby shoes, never worn."; }
};

export const generateStoryStarter = async (language: Language): Promise<string> => {
  const ai = getAI();
  try {
    const prompt = `Write the first sentence of a mystery novel. Language: ${getLanguageName(language)}. Return text only.`;
    const response = await ai.models.generateContent({ model: "gemini-3-flash-preview", contents: prompt });
    return response.text || "The door creaked open, revealing nothing but darkness.";
  } catch (e) { return "The door creaked open."; }
};

export const generateCaptionImage = async (): Promise<string | null> => {
  const ai = getAI();
  try {
    const prompt = "A surreal, vintage, funny collage art piece for a caption game. High contrast.";
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-image',
      contents: { parts: [{ text: prompt }] },
      config: { imageConfig: { aspectRatio: '1:1' } }
    });
    for (const part of response.candidates?.[0]?.content?.parts || []) {
      if (part.inlineData) return `data:image/png;base64,${part.inlineData.data}`;
    }
    return null;
  } catch (e) { return null; }
};

export const verifyScavengerSubmission = async (base64Image: string, challenge: string, language: Language): Promise<{match: boolean, reason: string}> => {
  const ai = getAI();
  try {
    const prompt = `Analyze if this image contains: "${challenge}". Respond with JSON. Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image.split(',')[1] } },
          { text: prompt }
        ]
      },
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            match: { type: Type.BOOLEAN },
            reason: { type: Type.STRING }
          },
          required: ["match", "reason"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return { match: false, reason: "Error verifying image." }; }
};

export const generateReaderPersona = async (genres: string[], favoriteBook: string, language: Language): Promise<ReaderPersona> => {
  const ai = getAI();
  try {
    const prompt = `Generate a Reader Persona. Genres: ${genres.join(', ')}. Fav: "${favoriteBook}". Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            description: { type: Type.STRING },
            archetype: { type: Type.STRING }
          },
          required: ["title", "description", "archetype"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return { title: "The Reader", description: "A lover of books.", archetype: "Reader" }; }
};

export const generateShelfieGame = async (language: Language): Promise<ShelfieGameData> => {
  const ai = getAI();
  try {
    const prompt = `Generate a "Bookshelf Psychoanalysis" game. Language: ${getLanguageName(language)}.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: prompt,
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            books: { type: Type.ARRAY, items: { type: Type.STRING } },
            question: { type: Type.STRING },
            optionA: { type: Type.STRING },
            optionB: { type: Type.STRING },
            correctOption: { type: Type.STRING },
            reasoning: { type: Type.STRING }
          },
          required: ["books", "question", "optionA", "optionB", "correctOption", "reasoning"]
        }
      }
    });
    return JSON.parse(response.text || "{}");
  } catch (e) { return { books: ["1984"], question: "?", optionA: "A", optionB: "B", correctOption: "A", reasoning: "err" }; }
};

export const identifyShelfBooks = async (base64Image: string): Promise<PhysicalBook[]> => {
  const ai = getAI();
  try {
    const prompt = `Identify book spines in this image. Return as a list of book objects with title, author, and spine color.`;
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: {
        parts: [
          { inlineData: { mimeType: "image/jpeg", data: base64Image.split(',')[1] } },
          { text: prompt }
        ]
      },
      config: { 
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.ARRAY,
          items: {
            type: Type.OBJECT,
            properties: {
              id: { type: Type.STRING },
              title: { type: Type.STRING },
              author: { type: Type.STRING },
              spineColor: { type: Type.STRING },
              height: { type: Type.NUMBER }
            },
            required: ["id", "title", "author"]
          }
        }
      }
    });
    return JSON.parse(response.text || "[]");
  } catch (e) { return []; }
};
