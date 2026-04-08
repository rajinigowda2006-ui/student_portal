// ============================================================
// Student Service Portal - Backend Server
// Node.js + Express | JSON File Database
// ============================================================

const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');

const app = express();
const PORT = 3000;

// Path to the JSON database file
const DATA_FILE = path.join(__dirname, 'data.json');

// ─── Middleware ───────────────────────────────────────────────
app.use(cors()); // Allow cross-origin requests from frontend
app.use(express.json()); // Parse incoming JSON request bodies
app.use(express.static(path.join(__dirname, '../frontend'))); // Serve frontend files

// ─── Helper: Read JSON database ───────────────────────────────
function readData() {
  try {
    const raw = fs.readFileSync(DATA_FILE, 'utf8');
    return JSON.parse(raw);
  } catch (err) {
    // If file doesn't exist or is corrupt, return empty structure
    return { contacts: [] };
  }
}

// ─── Helper: Write JSON database ──────────────────────────────
function writeData(data) {
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

// ─── Initialize data.json if it doesn't exist ─────────────────
if (!fs.existsSync(DATA_FILE)) {
  writeData({ contacts: [] });
  console.log('📁 data.json created.');
}

// ============================================================
// API ROUTES
// ============================================================

// GET /api/contacts — Fetch all stored contact submissions
app.get('/api/contacts', (req, res) => {
  try {
    const data = readData();
    res.json({ success: true, contacts: data.contacts });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to read data.' });
  }
});

// POST /api/contacts — Store a new contact form submission
app.post('/api/contacts', (req, res) => {
  try {
    const { name, email, message } = req.body;

    // Basic validation
    if (!name || !email || !message) {
      return res.status(400).json({ success: false, message: 'All fields are required.' });
    }

    const data = readData();

    // Create new contact entry with timestamp and unique ID
    const newContact = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      message: message.trim(),
      submittedAt: new Date().toISOString()
    };

    data.contacts.push(newContact);
    writeData(data);

    res.status(201).json({ success: true, message: 'Contact submitted successfully!', contact: newContact });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to save data.' });
  }
});

// DELETE /api/contacts/:id — Delete a specific contact entry
app.delete('/api/contacts/:id', (req, res) => {
  try {
    const id = parseInt(req.params.id);
    const data = readData();

    const index = data.contacts.findIndex(c => c.id === id);
    if (index === -1) {
      return res.status(404).json({ success: false, message: 'Contact not found.' });
    }

    data.contacts.splice(index, 1);
    writeData(data);

    res.json({ success: true, message: 'Contact deleted.' });
  } catch (err) {
    res.status(500).json({ success: false, message: 'Failed to delete.' });
  }
});

// Catch-all: serve index.html for any unmatched route
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '../frontend/index.html'));
});

// ─── Start Server ──────────────────────────────────────────────
app.listen(PORT, () => {
  console.log(`\n🎓 Student Service Portal is running!`);
  console.log(`🌐 Open: http://localhost:${PORT}\n`);
});
