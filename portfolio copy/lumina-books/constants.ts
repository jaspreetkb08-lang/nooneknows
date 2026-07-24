

export const GENRES = [
  "Romance",
  "Fantasy",
  "Science Fiction",
  "Mystery",
  "Thriller",
  "Young Adult",
  "Non-Fiction",
  "Historical Fiction",
  "Horror",
  "Contemporary",
  "Classics",
  "Biography",
  "Dark Academia",
  "Psychological Thriller",
  "Literary Fiction",
  "Dystopian"
];

export const TROPES: Record<string, string[]> = {
  "Romance": ["Enemies to Lovers", "Fake Dating", "Forced Proximity", "Grumpy x Sunshine", "Second Chance", "Forbidden Love", "Royal Romance", "Office Romance", "Slow Burn", "Marriage of Convenience", "Billionaire", "Mafia Romance"],
  "Fantasy": ["The Chosen One", "Found Family", "Magic System", "Political Intrigue", "Quest", "Dark Fantasy", "Faedark", "Urban Fantasy", "Magical Realism", "Dragons"],
  "Mystery": ["Whodunit", "Locked Room", "Unreliable Narrator", "Noir", "Cozy Mystery", "Police Procedural", "Amateur Sleuth"],
  "Thriller": ["Psychological", "Spy", "Conspiracy", "Revenge", "Survival", "Domestic Thriller", "Serial Killer"],
  "Science Fiction": ["Space Opera", "Dystopian", "Cyberpunk", "Time Travel", "First Contact", "AI Rebellion", "Post-Apocalyptic"],
  "Young Adult": ["Coming of Age", "High School Drama", "First Love", "Identity", "Academy", "Love Triangle"],
  "Horror": ["Gothic", "Slasher", "Paranormal", "Psychological Horror", "Body Horror", "Haunted House", "Cosmic Horror"],
  "Historical Fiction": ["WWII", "Regency Era", "Victorian", "Ancient Civilizations", "The Roaring Twenties", "Medieval"],
  "Dark Academia": ["Secret Society", "Obsessive Friendship", "Murder Mystery", "University Setting", "Forbidden Knowledge"],
};

// Expanded list of authors with verifiable, high-quality real images
export const MOCK_AUTHORS = [
  // --- The Heavy Hitters (Requested) ---
  { name: "Stephen King", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/Stephen_King_-_Comicon.jpg/800px-Stephen_King_-_Comicon.jpg" },
  { name: "J.K. Rowling", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/5d/J._K._Rowling_2010.jpg/800px-J._K._Rowling_2010.jpg" },
  { name: "Colleen Hoover", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Colleen_Hoover_2014.jpg/800px-Colleen_Hoover_2014.jpg" },
  { name: "Neil Gaiman", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3b/Neil_Gaiman_2013_by_Kyle_Cassidy.jpg/800px-Neil_Gaiman_2013_by_Kyle_Cassidy.jpg" },
  { name: "Margaret Atwood", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/22/Margaret_Atwood_Eden_Mills_Writers_Festival_2016_%28headshot%29.jpg/800px-Margaret_Atwood_Eden_Mills_Writers_Festival_2016_%28headshot%29.jpg" },
  { name: "Dan Brown", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/ca/Dan_Brown_bookjacket_cropped.jpg/800px-Dan_Brown_bookjacket_cropped.jpg" },
  { name: "Brandon Sanderson", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ef/Brandon_Sanderson_-_Lucca_Comics_%26_Games_2019.jpg/800px-Brandon_Sanderson_-_Lucca_Comics_%26_Games_2019.jpg" },
  { name: "Leigh Bardugo", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/02/Leigh_Bardugo_by_Gage_Skidmore.jpg/800px-Leigh_Bardugo_by_Gage_Skidmore.jpg" },
  { name: "Rick Riordan", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a2/Rick_Riordan.jpg/800px-Rick_Riordan.jpg" },
  { name: "Sally Rooney", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/05/Sally_Rooney_2017_%28cropped%29.jpg/640px-Sally_Rooney_2017_%28cropped%29.jpg" },
  { name: "Khaled Hosseini", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Khaled_Hosseini_2015.jpg/800px-Khaled_Hosseini_2015.jpg" },
  { name: "Donna Tartt", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4b/Donna_Tartt_2014.jpg/640px-Donna_Tartt_2014.jpg" },
  { name: "Haruki Murakami", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/77/HarukiMurakami.png/800px-HarukiMurakami.png" },
  { name: "Danielle Steel", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/60/Danielle_Steel_2013.jpg/800px-Danielle_Steel_2013.jpg" },
  { name: "John Green", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e3/John_Green_by_Gage_Skidmore.jpg/800px-John_Green_by_Gage_Skidmore.jpg" },
  
  // --- Romance & Contemporary Favorites ---
  { name: "Ana Huang", image: "https://images.gr-assets.com/authors/1580242250p8/17330752.jpg" },
  { name: "Emily Henry", image: "https://images.gr-assets.com/authors/1563215904p8/16143929.jpg" },
  { name: "Taylor Jenkins Reid", image: "https://images.gr-assets.com/authors/1560799863p8/6537332.jpg" },
  { name: "Sarah J. Maas", image: "https://images.gr-assets.com/authors/1683664771p8/3433047.jpg" },
  { name: "Julia Quinn", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/23/Julia_Quinn_2018.jpg/640px-Julia_Quinn_2018.jpg" },
  { name: "Ali Hazelwood", image: "https://images.gr-assets.com/authors/1611612088p8/20562997.jpg" },

  // --- Fantasy & Sci-Fi Legends ---
  { name: "George R.R. Martin", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/ed/Portrait_photoshoot_at_Worldcon_75%2C_Helsinki%2C_before_the_Hugo_Awards_%E2%80%93_George_R._R._Martin.jpg/800px-Portrait_photoshoot_at_Worldcon_75%2C_Helsinki%2C_before_the_Hugo_Awards_%E2%80%93_George_R._R._Martin.jpg" },
  { name: "J.R.R. Tolkien", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b4/Tolkien_1916.jpg/640px-Tolkien_1916.jpg" },
  { name: "Ursula K. Le Guin", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/26/Ursula_K._Le_Guin_by_Gage_Skidmore.jpg/800px-Ursula_K._Le_Guin_by_Gage_Skidmore.jpg" },
  { name: "Frank Herbert", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c5/Frank_Herbert_-_1978.jpg/640px-Frank_Herbert_-_1978.jpg" },
  { name: "Terry Pratchett", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Terry_Pratchett_2012.jpg/800px-Terry_Pratchett_2012.jpg" },
  { name: "V.E. Schwab", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/87/V._E._Schwab_by_Gage_Skidmore.jpg/640px-V._E._Schwab_by_Gage_Skidmore.jpg" },

  // --- Thriller & Mystery ---
  { name: "Agatha Christie", image: "https://upload.wikimedia.org/wikipedia/commons/c/cf/Agatha_Christie.png" },
  { name: "James Patterson", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1d/James_Patterson.jpg/640px-James_Patterson.jpg" },
  { name: "Gillian Flynn", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/86/Gillian_Flynn_by_Gage_Skidmore.jpg/640px-Gillian_Flynn_by_Gage_Skidmore.jpg" },
  { name: "Arthur Conan Doyle", image: "https://upload.wikimedia.org/wikipedia/commons/b/bb/Conan_doyle.jpg" },

  // --- Literary Classics & Historical ---
  { name: "Jane Austen", image: "https://upload.wikimedia.org/wikipedia/commons/d/d4/Jane_Austen_coloured_version.jpg" },
  { name: "Oscar Wilde", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1b/Oscar_Wilde_portrait_by_Napoleon_Sarony_-_albumen_print.jpg/800px-Oscar_Wilde_portrait_by_Napoleon_Sarony_-_albumen_print.jpg" },
  { name: "Edgar Allan Poe", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/97/Edgar_Allan_Poe_2.jpg/800px-Edgar_Allan_Poe_2.jpg" },
  { name: "Ernest Hemingway", image: "https://upload.wikimedia.org/wikipedia/commons/2/28/ErnestHemingway.jpg" },
  { name: "F. Scott Fitzgerald", image: "https://upload.wikimedia.org/wikipedia/commons/5/5c/F_Scott_Fitzgerald_1921.jpg" },
  { name: "Virginia Woolf", image: "https://upload.wikimedia.org/wikipedia/commons/0/0b/George_Charles_Beresford_-_Virginia_Woolf_in_1902_-_Restoration.jpg" },
  { name: "Mark Twain", image: "https://upload.wikimedia.org/wikipedia/commons/2/25/Mark_Twain%2C_Brady-Handy_photo_portrait%2C_Feb_7%2C_1871%2C_cropped.jpg" },
  { name: "Charles Dickens", image: "https://upload.wikimedia.org/wikipedia/commons/a/aa/Dickens_Gurney_head.jpg" },
  { name: "Leo Tolstoy", image: "https://upload.wikimedia.org/wikipedia/commons/c/c6/L.N.Tolstoy_Prokudin-Gorsky.jpg" },
  { name: "Mary Shelley", image: "https://upload.wikimedia.org/wikipedia/commons/6/65/RothwellMaryShelley.jpg" },
  { name: "George Orwell", image: "https://upload.wikimedia.org/wikipedia/commons/7/7e/George_Orwell_press_photo.jpg" },
  { name: "Franz Kafka", image: "https://upload.wikimedia.org/wikipedia/commons/2/26/Franz_Kafka%2C_1923.jpg" },

  // --- International & Diverse Voices ---
  { name: "Gabriel García Márquez", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/0f/Gabriel_Garcia_Marquez.jpg/640px-Gabriel_Garcia_Marquez.jpg" },
  { name: "Chimamanda Ngozi Adichie", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Chimamanda_Adichie_cropped.jpg/640px-Chimamanda_Adichie_cropped.jpg" },
  { name: "Paulo Coelho", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Paulo_Coelho_19052007.jpg/640px-Paulo_Coelho_19052007.jpg" },
  { name: "Isabel Allende", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Isabel_Allende_-_Frankfurter_Buchmesse_2015_%2822129757682%29.jpg/640px-Isabel_Allende_-_Frankfurter_Buchmesse_2015_%2822129757682%29.jpg" },
  { name: "Arundhati Roy", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/a6/Arundhati_Roy_W.jpg/640px-Arundhati_Roy_W.jpg" },
  { name: "Chinua Achebe", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/72/Chinua_Achebe_-_Buffalo_2008_crop.jpg/640px-Chinua_Achebe_-_Buffalo_2008_crop.jpg" },
];

// Deterministic color generator for placeholders
export const getPlaceholderColor = (str: string) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    hash = str.charCodeAt(i) + ((hash << 5) - hash);
  }
  const c = (hash & 0x00ffffff).toString(16).toUpperCase();
  return '#' + '00000'.substring(0, 6 - c.length) + c;
};

// Deterministic image generator (Fallback)
export const getBookCover = (title: string, author: string, isbn?: string) => {
  if (isbn) {
    return `https://covers.openlibrary.org/b/isbn/${isbn.replace(/-/g, '')}-L.jpg`;
  }
  const seed = title.length + (title.charCodeAt(0) || 0) + (author.charCodeAt(0) || 0);
  return `https://picsum.photos/seed/${seed}/300/450`;
};