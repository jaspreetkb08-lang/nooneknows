const fs = require('fs');
const path = require('path');
const mongoose = require('mongoose');
const { v4: uuidv4 } = require('uuid');

let isMongo = false;
let jsonDbInstance = null;

// Simple Local JSON DB Implementation
class JsonDb {
  constructor(dirPath) {
    this.dir = dirPath;
    if (!fs.existsSync(this.dir)) {
      fs.mkdirSync(this.dir, { recursive: true });
    }
  }

  getFile(collectionName) {
    return path.join(this.dir, `${collectionName}.json`);
  }

  read(collectionName) {
    const filePath = this.getFile(collectionName);
    if (!fs.existsSync(filePath)) {
      return [];
    }
    try {
      const content = fs.readFileSync(filePath, 'utf8');
      return JSON.parse(content);
    } catch (err) {
      console.error(`Error reading local JSON file ${collectionName}.json:`, err);
      return [];
    }
  }

  write(collectionName, data) {
    const filePath = this.getFile(collectionName);
    try {
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf8');
      return true;
    } catch (err) {
      console.error(`Error writing to local JSON file ${collectionName}.json:`, err);
      return false;
    }
  }

  find(collectionName, filter = {}) {
    const items = this.read(collectionName);
    return items.filter(item => {
      for (let key in filter) {
        if (item[key] !== filter[key]) return false;
      }
      return true;
    });
  }

  findOne(collectionName, filter = {}) {
    const items = this.read(collectionName);
    return items.find(item => {
      for (let key in filter) {
        if (item[key] !== filter[key]) return false;
      }
      return true;
    }) || null;
  }

  insert(collectionName, item) {
    const items = this.read(collectionName);
    const newItem = {
      id: uuidv4(),
      createdAt: new Date().toISOString(),
      ...item
    };
    items.push(newItem);
    this.write(collectionName, items);
    return newItem;
  }

  update(collectionName, filter, updates) {
    const items = this.read(collectionName);
    let updatedCount = 0;
    const newItems = items.map(item => {
      let matches = true;
      for (let key in filter) {
        if (item[key] !== filter[key]) matches = false;
      }
      if (matches) {
        updatedCount++;
        return {
          ...item,
          ...updates,
          updatedAt: new Date().toISOString()
        };
      }
      return item;
    });
    this.write(collectionName, newItems);
    return updatedCount;
  }

  delete(collectionName, filter) {
    const items = this.read(collectionName);
    const filtered = items.filter(item => {
      let matches = true;
      for (let key in filter) {
        if (item[key] !== filter[key]) matches = false;
      }
      return !matches;
    });
    this.write(collectionName, filtered);
    return items.length - filtered.length;
  }
}

// Mongoose Schemas (for actual MongoDB connection if available)
const SessionSchema = new mongoose.Schema({
  title: String,
  description: String,
  type: { type: String, enum: ['Virtual', 'In-Person'] },
  venue: String,
  price: Number,
  duration: String,
  image: String,
  vibe: String,
  date: String,
  time: String
}, { timestamps: true });

const VenueSchema = new mongoose.Schema({
  name: String,
  description: String,
  type: { type: String, enum: ['Cafe', 'Museum'] },
  address: String,
  image: String,
  vibe: String,
  sessions: [String]
}, { timestamps: true });

const TherapistSchema = new mongoose.Schema({
  name: String,
  role: String,
  specialty: [String],
  vibe: String,
  location: String,
  rating: Number,
  image: String,
  about: String
}, { timestamps: true });

const BookingSchema = new mongoose.Schema({
  sessionTitle: String,
  sessionType: String,
  venue: String,
  date: String,
  time: String,
  price: Number,
  status: { type: String, default: 'Upcoming' }
}, { timestamps: true });

const JournalSchema = new mongoose.Schema({
  date: String,
  mood: String,
  notes: String,
  drawing: String // base64 string
}, { timestamps: true });

let SessionModel, VenueModel, TherapistModel, BookingModel, JournalModel;

async function connectDb() {
  const dbPath = path.join(__dirname, 'data');
  jsonDbInstance = new JsonDb(dbPath);

  if (process.env.MONGODB_URI) {
    try {
      await mongoose.connect(process.env.MONGODB_URI);
      console.log('MongoDB connected successfully.');
      isMongo = true;
      
      SessionModel = mongoose.model('Session', SessionSchema);
      VenueModel = mongoose.model('Venue', VenueSchema);
      TherapistModel = mongoose.model('Therapist', TherapistSchema);
      BookingModel = mongoose.model('Booking', BookingSchema);
      JournalModel = mongoose.model('Journal', JournalSchema);
    } catch (err) {
      console.error('MongoDB connection failed. Falling back to JSON database:', err.message);
      isMongo = false;
    }
  } else {
    console.log('No MONGODB_URI provided. Running in local JSON database mode.');
    isMongo = false;
  }
}

// Unified Database Interface
const db = {
  connect: connectDb,
  
  sessions: {
    find: async (filter) => {
      if (isMongo) return await SessionModel.find(filter);
      return jsonDbInstance.find('sessions', filter);
    },
    findOne: async (filter) => {
      if (isMongo) return await SessionModel.findOne(filter);
      return jsonDbInstance.findOne('sessions', filter);
    },
    insert: async (data) => {
      if (isMongo) return await SessionModel.create(data);
      return jsonDbInstance.insert('sessions', data);
    }
  },
  
  venues: {
    find: async (filter) => {
      if (isMongo) return await VenueModel.find(filter);
      return jsonDbInstance.find('venues', filter);
    },
    insert: async (data) => {
      if (isMongo) return await VenueModel.create(data);
      return jsonDbInstance.insert('venues', data);
    }
  },
  
  therapists: {
    find: async (filter) => {
      if (isMongo) return await TherapistModel.find(filter);
      return jsonDbInstance.find('therapists', filter);
    },
    insert: async (data) => {
      if (isMongo) return await TherapistModel.create(data);
      return jsonDbInstance.insert('therapists', data);
    }
  },
  
  bookings: {
    find: async (filter) => {
      if (isMongo) return await BookingModel.find(filter);
      return jsonDbInstance.find('bookings', filter);
    },
    insert: async (data) => {
      if (isMongo) return await BookingModel.create(data);
      return jsonDbInstance.insert('bookings', data);
    }
  },
  
  journal: {
    find: async (filter) => {
      if (isMongo) return await JournalModel.find(filter).sort({ createdAt: -1 });
      const items = jsonDbInstance.find('journal', filter);
      return items.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    },
    insert: async (data) => {
      if (isMongo) return await JournalModel.create(data);
      return jsonDbInstance.insert('journal', data);
    }
  }
};

module.exports = db;
