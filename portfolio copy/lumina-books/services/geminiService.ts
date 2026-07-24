
import { GoogleGenAI, Type } from "@google/genai";
import { Book, LibraryLocation, SearchResult } from "../types";
import { getBookCover } from "../constants";

const getAI = () => new GoogleGenAI({ apiKey: process.env.API_KEY || "PLACEHOLDER_API_KEY" });

const isPlaceholderKey = !process.env.API_KEY || process.env.API_KEY === "PLACEHOLDER_API_KEY";

const REAL_MOCK_BOOKS: Book[] = [
    { id: "dune", title: "Dune", author: "Frank Herbert", description: "Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides, heir to a noble family tasked with ruling an inhospitable world where the only thing of value is the 'spice' melange.", genre: "Science Fiction", releaseDate: "1965-08-01", rating: 4.8, isbn: "9780441172719", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780441172719-L.jpg" },
    { id: "1984", title: "1984", author: "George Orwell", description: "Among the seminal texts of the 20th century, Nineteen Eighty-Four is a rare work that grows more haunting as its futuristic purgatory becomes more real.", genre: "Science Fiction", releaseDate: "1949-06-08", rating: 4.7, isbn: "9780451524935", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780451524935-L.jpg" },
    { id: "pride-and-prejudice", title: "Pride and Prejudice", author: "Jane Austen", description: "Since its immediate success in 1813, Pride and Prejudice has remained one of the most popular novels in the English language.", genre: "Romance", releaseDate: "1813-01-28", rating: 4.6, isbn: "9780141439518", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780141439518-L.jpg" },
    { id: "the-hobbit", title: "The Hobbit", author: "J.R.R. Tolkien", description: "A great modern classic and the prelude to The Lord of the Rings.", genre: "Fantasy", releaseDate: "1937-09-21", rating: 4.8, isbn: "9780547928227", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780547928227-L.jpg" },
    { id: "harry-potter-1", title: "Harry Potter and the Sorcerer's Stone", author: "J.K. Rowling", description: "Harry Potter's life is miserable. His parents are dead and he's stuck with his heartless relatives, who force him to live in a tiny closet under the stairs.", genre: "Fantasy", releaseDate: "1997-06-26", rating: 4.9, isbn: "9780590353427", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780590353427-L.jpg" },
    { id: "it-ends-with-us", title: "It Ends with Us", author: "Colleen Hoover", description: "Lily hasn't always had it easy, but that's never stopped her from working hard for the life she wants.", genre: "Romance", releaseDate: "2016-08-02", rating: 4.5, isbn: "9781501110368", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9781501110368-L.jpg" },
    { id: "the-shining", title: "The Shining", author: "Stephen King", description: "Jack Torrance's new job at the Overlook Hotel is the perfect chance for a fresh start.", genre: "Horror", releaseDate: "1977-01-28", rating: 4.6, isbn: "9780307743657", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780307743657-L.jpg" },
    { id: "game-of-thrones", title: "A Game of Thrones", author: "George R.R. Martin", description: "Here is the first volume in George R. R. Martin’s magnificent cycle of novels that includes A Clash of Kings and A Storm of Swords.", genre: "Fantasy", releaseDate: "1996-08-06", rating: 4.7, isbn: "9780553593716", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780553593716-L.jpg" },
    { id: "the-da-vinci-code", title: "The Da Vinci Code", author: "Dan Brown", description: "An ingenious code hidden in the works of Leonardo da Vinci.", genre: "Mystery", releaseDate: "2003-03-18", rating: 4.4, isbn: "9780307474278", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780307474278-L.jpg" },
    { id: "the-alchemist", title: "The Alchemist", author: "Paulo Coelho", description: "Paulo Coelho's enchanting novel has inspired a devoted following around the world.", genre: "Fantasy", releaseDate: "1988-01-01", rating: 4.6, isbn: "9780062315007", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780062315007-L.jpg" },
    { id: "gone-girl", title: "Gone Girl", author: "Gillian Flynn", description: "Marriage can be a real killer.", genre: "Thriller", releaseDate: "2012-06-05", rating: 4.5, isbn: "9780307588371", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780307588371-L.jpg" },
    { id: "seven-husbands", title: "The Seven Husbands of Evelyn Hugo", author: "Taylor Jenkins Reid", description: "Aging and reclusive Hollywood movie icon Evelyn Hugo is finally ready to tell the truth about her glamorous and scandalous life.", genre: "Historical Fiction", releaseDate: "2017-06-13", rating: 4.6, isbn: "9781501161933", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9781501161933-L.jpg" },
    { id: "normal-people", title: "Normal People", author: "Sally Rooney", description: "At school Connell and Marianne pretend not to know each other. He’s popular and well-adjusted, star of the school football team, while she is lonely, proud, and intensely private.", genre: "Contemporary", releaseDate: "2018-08-28", rating: 4.3, isbn: "9781984822178", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9781984822178-L.jpg" },
    { id: "silent-patient", title: "The Silent Patient", author: "Alex Michaelides", description: "A shocking psychological thriller of a woman's act of violence against her husband—and of the therapist obsessed with uncovering her motive.", genre: "Thriller", releaseDate: "2019-02-05", rating: 4.5, isbn: "9781250301697", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9781250301697-L.jpg" },
    { id: "project-hail-mary", title: "Project Hail Mary", author: "Andy Weir", description: "Ryland Grace is the sole survivor on a desperate, last-chance mission—and if he fails, humanity and the earth itself will perish.", genre: "Science Fiction", releaseDate: "2021-05-04", rating: 4.8, isbn: "9780593135204", reviews: [], coverUrl: "https://covers.openlibrary.org/b/isbn/9780593135204-L.jpg" }
];

const getRealMockBooks = (count: number, theme?: string): Book[] => {
    let shuffled = [...REAL_MOCK_BOOKS].sort(() => 0.5 - Math.random());
    if (theme) {
        const lowerTheme = theme.toLowerCase();
        const matches = shuffled.filter(b => b.genre.toLowerCase().includes(lowerTheme) || b.author.toLowerCase().includes(lowerTheme) || b.title.toLowerCase().includes(lowerTheme));
        const others = shuffled.filter(b => !matches.includes(b));
        shuffled = [...matches, ...others];
    }
    return shuffled.slice(0, count);
};

// --- Schemas ---

const reviewSchema = {
  type: Type.OBJECT,
  properties: {
    reviewerName: { type: Type.STRING },
    rating: { type: Type.NUMBER },
    comment: { type: Type.STRING },
  },
};

const bookSchema = {
  type: Type.OBJECT,
  properties: {
    id: { type: Type.STRING },
    title: { type: Type.STRING },
    author: { type: Type.STRING },
    description: { type: Type.STRING },
    genre: { type: Type.STRING },
    releaseDate: { type: Type.STRING },
    rating: { type: Type.NUMBER },
    isbn: { type: Type.STRING, description: "ACCURATE ISBN-13. Essential for real cover." },
    reviews: {
      type: Type.ARRAY,
      items: reviewSchema,
    },
  },
  required: ["title", "author", "description", "genre", "isbn"],
};

const bookListSchema = {
  type: Type.ARRAY,
  items: bookSchema,
};

// --- API Calls ---

export const fetchRecommendations = async (criteria: string[], isTrope = false): Promise<Book[]> => {
  try {
    if (isPlaceholderKey) {
        return new Promise(resolve => setTimeout(() => resolve(getRealMockBooks(15, criteria[0] || "Trending")), 1000));
    }
    const ai = getAI();
    let prompt = "";
    
    if (isTrope) {
       prompt = `Recommend 15 books fitting the trope: "${criteria.join(", ")}". Mix of popular and hidden gems.
       CRITICAL: Return strictly valid JSON with valid ISBN-13 for real covers.`;
    } else {
       prompt = `Recommend 15 trending books in genres: ${criteria.join(", ")}. Diverse authors.
       CRITICAL: Return strictly valid JSON with valid ISBN-13 for real covers.`;
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookListSchema,
        systemInstruction: "You are a fast librarian API. Provide accurate ISBN-13s.",
      },
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((b: any) => ({
      ...b,
      coverUrl: getBookCover(b.title, b.author, b.isbn),
      id: b.id || b.title.replace(/\\s+/g, '-').toLowerCase()
    }));
  } catch (error) {
    console.error("Failed to fetch recommendations", error);
    return [];
  }
};

export const fetchLatestBooks = async (): Promise<Book[]> => {
  try {
    if (isPlaceholderKey) {
        return new Promise(resolve => setTimeout(() => resolve(getRealMockBooks(12, "New Release")), 800));
    }
    const ai = getAI();
    const prompt = `Recommend 12 highly anticipated or recently released books (last 12 months) across major genres (Romance, Fantasy, Thriller).
    Include release date.
    CRITICAL: Must have valid ISBN-13.`;
  
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookListSchema,
        systemInstruction: "You are a librarian tracking new releases. Return JSON.",
      },
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((b: any) => ({
      ...b,
      coverUrl: getBookCover(b.title, b.author, b.isbn),
      id: b.title.replace(/\\s+/g, '-').toLowerCase()
    }));
  } catch (error) {
    console.error("Failed to fetch latest", error);
    return [];
  }
};

export const fetchAuthorBooks = async (authorName: string): Promise<Book[]> => {
  try {
    if (isPlaceholderKey) {
        return new Promise(resolve => setTimeout(() => resolve(getRealMockBooks(15, authorName)), 800));
    }
    const ai = getAI();
    const prompt = `List 15 popular books by ${authorName}. Include correct ISBN-13.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookListSchema,
      },
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((b: any) => ({
      ...b,
      coverUrl: getBookCover(b.title, b.author, b.isbn),
      id: b.title.replace(/\\s+/g, '-').toLowerCase()
    }));
  } catch (error) {
    console.error("Failed to fetch author books", error);
    return [];
  }
};

export const searchBooksAndAuthors = async (query: string): Promise<SearchResult[]> => {
  try {
    if (isPlaceholderKey) {
        return [
            { type: 'book', label: `Search result for ${query}`, value: `Search result for ${query}` },
            { type: 'author', label: `Author of ${query}`, value: `Author of ${query}` }
        ];
    }
    const ai = getAI();
    const prompt = `Autocomplete "${query}". Max 6 items. Return JSON.`;

    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: {
            type: Type.ARRAY,
            items: {
                type: Type.OBJECT,
                properties: {
                    type: { type: Type.STRING, enum: ["book", "author"] },
                    label: { type: Type.STRING },
                    subLabel: { type: Type.STRING, nullable: true }
                }
            }
        }
      },
    });

    const data = JSON.parse(response.text || "[]");
    return data.map((item: any) => ({
      ...item,
      value: item.label
    }));
  } catch (error) {
    console.error("Search failed", error);
    return [];
  }
};

export const autocompleteCities = async (query: string): Promise<string[]> => {
    const ai = getAI();
    const prompt = `Suggest 5 major cities that start with or match "${query}". Return simple array of strings "City, Country".`;
  
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
          responseSchema: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
          }
        },
      });
  
      return JSON.parse(response.text || "[]");
    } catch (error) {
      console.error("City search failed", error);
      return [];
    }
};

export const findLibrariesByQuery = async (locationQuery: string): Promise<LibraryLocation[]> => {
    const ai = getAI();
    // We use the locationQuery directly in the prompt for Google Maps tool
    const prompt = `Find 5 public libraries in ${locationQuery}.`;
  
    try {
      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          tools: [{ googleMaps: {} }],
        },
      });
  
      const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
      const libraries: LibraryLocation[] = [];
  
      if (chunks) {
        chunks.forEach((chunk) => {
          if (chunk.maps) {
            libraries.push({
              name: chunk.maps.title || "Unknown Library",
              uri: (chunk.maps as any).googleMapsUri || (chunk.maps as any).uri || "",
              address: "View on Map", 
            });
          }
        });
      }
      
      const uniqueLibs = Array.from(new Map(libraries.map(item => [item.uri, item])).values());
      return uniqueLibs.slice(0, 5); 
    } catch (error) {
      console.error("Maps search failed", error);
      return [];
    }
};

export const findNearbyLibraries = async (lat: number, lng: number, bookTitle: string): Promise<LibraryLocation[]> => {
  const ai = getAI();
  const prompt = `Find 5 public libraries near here.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        tools: [{ googleMaps: {} }],
        toolConfig: {
          retrievalConfig: {
            latLng: {
              latitude: lat,
              longitude: lng,
            },
          },
        },
      },
    });

    const chunks = response.candidates?.[0]?.groundingMetadata?.groundingChunks;
    const libraries: LibraryLocation[] = [];

    if (chunks) {
      chunks.forEach((chunk) => {
        if (chunk.maps) {
          libraries.push({
            name: chunk.maps.title || "Unknown Library",
            uri: (chunk.maps as any).googleMapsUri || (chunk.maps as any).uri || "",
            address: "View on Map", 
          });
        }
      });
    }
    
    const uniqueLibs = Array.from(new Map(libraries.map(item => [item.uri, item])).values());
    return uniqueLibs.slice(0, 5); 
  } catch (error) {
    console.error("Maps search failed", error);
    return [];
  }
};

export const fetchBookDetails = async (title: string, authorName?: string): Promise<Book | null> => {
  try {
    if (isPlaceholderKey) {
        return new Promise(resolve => setTimeout(() => resolve(getRealMockBooks(1, title)[0]), 400));
    }
    const ai = getAI();
    const prompt = `Details for "${title}" ${authorName ? `by ${authorName}` : ''}. Include accurate ISBN-13.`;
  
    const response = await ai.models.generateContent({
      model: "gemini-2.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        responseSchema: bookSchema,
      },
    });

    const data = JSON.parse(response.text || "{}");
    return {
      ...data,
      coverUrl: getBookCover(data.title, data.author, data.isbn),
      id: data.title.replace(/\\s+/g, '-').toLowerCase()
    };
  } catch (error) {
    console.error("Failed to fetch book details", error);
    return null;
  }
};
