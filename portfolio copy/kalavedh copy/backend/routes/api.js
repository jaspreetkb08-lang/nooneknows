const express = require('express');
const router = express.Router();
const db = require('../db');

// --- SESSIONS ---
// Get all sessions
router.get('/sessions', async (req, res) => {
  try {
    const sessions = await db.sessions.find({});
    res.json(sessions);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch sessions: ' + err.message });
  }
});

// --- VENUES ---
// Get all venues
router.get('/venues', async (req, res) => {
  try {
    const venues = await db.venues.find({});
    res.json(venues);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch venues: ' + err.message });
  }
});

// --- THERAPISTS ---
// Get all therapists
router.get('/therapists', async (req, res) => {
  try {
    const therapists = await db.therapists.find({});
    res.json(therapists);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch therapists: ' + err.message });
  }
});

// --- BOOKINGS ---
// Get all bookings
router.get('/bookings', async (req, res) => {
  try {
    const bookings = await db.bookings.find({});
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch bookings: ' + err.message });
  }
});

// Create a booking
router.post('/bookings', async (req, res) => {
  try {
    const { sessionTitle, sessionType, venue, date, time, price } = req.body;
    if (!sessionTitle || !sessionType || !date || !time) {
      return res.status(400).json({ error: 'Missing required booking fields.' });
    }
    const newBooking = await db.bookings.insert({
      sessionTitle,
      sessionType,
      venue: venue || 'Virtual',
      date,
      time,
      price: price || 0,
      status: 'Upcoming'
    });
    res.status(201).json(newBooking);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create booking: ' + err.message });
  }
});

// --- JOURNAL ---
// Get all journal entries
router.get('/journal', async (req, res) => {
  try {
    const journalEntries = await db.journal.find({});
    res.json(journalEntries);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch journal entries: ' + err.message });
  }
});

// Create a journal entry
router.post('/journal', async (req, res) => {
  try {
    const { date, mood, notes, drawing } = req.body;
    if (!date || !mood) {
      return res.status(400).json({ error: 'Date and mood are required.' });
    }
    const newEntry = await db.journal.insert({
      date,
      mood,
      notes: notes || '',
      drawing: drawing || '' // Base64 drawing
    });
    res.status(201).json(newEntry);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create journal entry: ' + err.message });
  }
});

module.exports = router;
