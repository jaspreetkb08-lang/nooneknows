const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const db = require('./db');
const apiRoutes = require('./routes/api');

const app = express();
const PORT = process.env.PORT || 5001;

// Middleware
app.use(cors());
app.use(express.json({ limit: '10mb' })); // Support base64 canvas drawing saves
app.use(express.urlencoded({ extended: true, limit: '10mb' }));

// API Router
app.use('/api', apiRoutes);

// Seed Data helper
async function seedDatabase() {
  try {
    // Force reset seeding if data exists to apply the new branding and structure
    // We can clean existing tables in local JSON mode or mongoose:
    await db.venues.insert({ _clearAll: true }); // A special trigger inside our db.js or we can just empty the files.
    // Wait, let's write simple empty lists to backend/data files to clear them, or we can just let db handle it.
    // Let's implement clearing in server.js by deleting/overwriting files or checking if we want to reset.
    // Let's force reset by emptying the local JSON file database collections
    const fs = require('fs');
    const dataDir = path.join(__dirname, 'data');
    if (fs.existsSync(dataDir)) {
      fs.writeFileSync(path.join(dataDir, 'venues.json'), '[]', 'utf8');
      fs.writeFileSync(path.join(dataDir, 'sessions.json'), '[]', 'utf8');
      fs.writeFileSync(path.join(dataDir, 'therapists.json'), '[]', 'utf8');
    }

    console.log('Seeding Venues...');
    const defaultVenues = [
      {
        name: "The Clay Pot Cafe",
        description: "A cozy community cafe filled with the aroma of roasted coffee and wet clay. art hosts physical wheel throwing and clay sessions here.",
        type: "Cafe",
        address: "12, Siri Fort Road, Delhi",
        image: "https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&q=80&w=800",
        vibe: "Warm, Earthy, and Inviting",
        sessions: ["Clay Sculpting & Somatic Release"]
      },
      {
        name: "National Gallery of Modern Art",
        description: "A spacious, quiet, white-walled sanctuary. art hosts deep-focus sketching, mindfulness looking, and charcoal classes here.",
        type: "Museum",
        address: "Jaipur House, India Gate, Delhi",
        image: "https://images.unsplash.com/photo-1579783902614-a3fb3927b6a5?auto=format&fit=crop&q=80&w=800",
        vibe: "Spacious, Reflective, and Quiet",
        sessions: ["Charcoal Shadows & Light", "Abstract Canvas Expression"]
      },
      {
        name: "The Heritage Garden",
        description: "An open-air haven surrounded by ancient carved pillars and lush green lawns. art outdoor watercolor events take place here.",
        type: "Museum",
        address: "National Crafts Museum, Pragati Maidan, Delhi",
        image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?auto=format&fit=crop&q=80&w=800",
        vibe: "Serene, Natural, and Open",
        sessions: ["Collage of Memories", "Watercolor & Mindfulness"]
      },
      {
        name: "Zen Brew Cafe",
        description: "Soft lighting, bamboo screens, and custom herbal tea selections. art hosts small, intimate self-reflection groups here.",
        type: "Cafe",
        address: "Hauz Khas Village, Delhi",
        image: "https://images.unsplash.com/photo-1498804103079-a6351b050096?auto=format&fit=crop&q=80&w=800",
        vibe: "Cozy, Calming, and Harmonious",
        sessions: ["Watercolor & Mindfulness"]
      }
    ];
    for (const v of defaultVenues) {
      await db.venues.insert(v);
    }

    console.log('Seeding Sessions...');
    const defaultSessions = [
      {
        title: "Watercolor & Mindfulness",
        description: "Explore water dynamics and fluid pigments. Lead by art, we practice releasing control by focusing on the flow of water and pigments.",
        type: "Virtual",
        venue: "Online Room (Zoom)",
        price: 1200,
        duration: "60 mins",
        image: "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&q=80&w=800",
        vibe: "Flow, Calm, Release",
        date: "Every Tuesday & Friday",
        time: "17:00 - 18:00"
      },
      {
        title: "Clay Sculpting & Somatic Release",
        description: "Hands-on sculpting with organic clay. Connect with physical sensations in your hands to ground your nervous system, guided by art.",
        type: "In-Person",
        venue: "The Clay Pot Cafe",
        price: 2000,
        duration: "90 mins",
        image: "https://images.unsplash.com/photo-1565192647048-f997eed8799e?auto=format&fit=crop&q=80&w=800",
        vibe: "Grounded, Earthy, Tactile",
        date: "Saturday, June 13",
        time: "11:00 - 12:30"
      },
      {
        title: "Charcoal Shadows & Light",
        description: "Draw deep contrasts using soft willow charcoal and erasers. A therapeutic session with art to externalize and process complex emotions.",
        type: "In-Person",
        venue: "National Gallery of Modern Art",
        price: 2200,
        duration: "120 mins",
        image: "https://images.unsplash.com/photo-1579783928621-7a13d66a6211?auto=format&fit=crop&q=80&w=800",
        vibe: "Deep, Expressive, Restorative",
        date: "Sunday, June 14",
        time: "15:00 - 17:00"
      },
      {
        title: "Collage of Memories",
        description: "Bring old photographs, textiles, and clippings. Piece together stories into a visual autobiography under shaded trees with art.",
        type: "In-Person",
        venue: "The Heritage Garden",
        price: 1800,
        duration: "90 mins",
        image: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?auto=format&fit=crop&q=80&w=800",
        vibe: "Nostalgic, Tactile, Creative",
        date: "Saturday, June 20",
        time: "16:00 - 17:30"
      },
      {
        title: "Abstract Canvas Expression",
        description: "A large canvas, acrylic paints, spatulas, and sponges. Paint raw emotion using color theory guided by art.",
        type: "In-Person",
        venue: "National Gallery of Modern Art",
        price: 2500,
        duration: "120 mins",
        image: "https://images.unsplash.com/photo-1501876725168-00c445821c9e?auto=format&fit=crop&q=80&w=800",
        vibe: "Cathartic, Energetic, Bold",
        date: "Sunday, June 21",
        time: "11:00 - 13:00"
      }
    ];
    for (const s of defaultSessions) {
      await db.sessions.insert(s);
    }

    console.log('Seeding Therapists (Single Studio Profile)...');
    const defaultTherapists = [
      {
        name: "art Art Therapy Studio",
        role: "Expressive Art Therapist & Somatic Practitioner",
        specialty: ["Anxiety & Stress", "Trauma Integration", "Inner Child Discovery", "Grief Expression"],
        vibe: "Warm, Calming & Deeply Creative",
        location: "Delhi / Online",
        rating: 4.9,
        about: "Welcome to my creative space. I am the founder and resident art therapist of art. I blend sensory feedback, watercolor dynamics, somatic movement, and clay sculpting to help you explore and express feelings that go beyond spoken language.",
        image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200"
      }
    ];
    for (const t of defaultTherapists) {
      await db.therapists.insert(t);
    }
    console.log('Database verification and seeding complete.');
  } catch (err) {
    console.error('Error seeding database:', err);
  }
}

// Start Server
async function start() {
  await db.connect();
  await seedDatabase();
  app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
