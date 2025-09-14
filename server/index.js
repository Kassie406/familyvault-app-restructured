const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ storage: storage });

// Create uploads directory if it doesn't exist
const fs = require('fs');
if (!fs.existsSync('uploads')) {
  fs.mkdirSync('uploads');
}

// Routes
app.get('/api/health', (req, res) => {
  res.json({ message: 'Family Vault API is running!', timestamp: new Date().toISOString() });
});

// Document management routes
app.get('/api/documents', (req, res) => {
  // Mock data for now - in real app, this would come from database
  const documents = [
    { id: 1, name: 'Insurance_Policy_2024.pdf', type: 'insurance', uploadDate: '2024-01-15' },
    { id: 2, name: 'Property_Deed.pdf', type: 'property', uploadDate: '2024-01-10' },
    { id: 3, name: 'Tax_Documents_2023.zip', type: 'finance', uploadDate: '2024-01-05' }
  ];
  res.json(documents);
});

app.post('/api/documents/upload', upload.single('document'), (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No file uploaded' });
  }
  
  res.json({
    message: 'File uploaded successfully',
    file: {
      id: Date.now(),
      name: req.file.originalname,
      path: req.file.path,
      size: req.file.size,
      uploadDate: new Date().toISOString()
    }
  });
});

// Reminders routes
app.get('/api/reminders', (req, res) => {
  const reminders = [
    { id: 1, title: 'Insurance renewal due', date: '2024-02-15', priority: 'high' },
    { id: 2, title: 'Property tax payment', date: '2024-03-15', priority: 'high' },
    { id: 3, title: 'Annual health checkup', date: '2024-04-01', priority: 'medium' }
  ];
  res.json(reminders);
});

app.post('/api/reminders', (req, res) => {
  const { title, date, priority } = req.body;
  const newReminder = {
    id: Date.now(),
    title,
    date,
    priority,
    createdAt: new Date().toISOString()
  };
  res.json(newReminder);
});

// Property routes
app.get('/api/property', (req, res) => {
  const properties = [
    { id: 1, address: '123 Main St', type: 'Primary Residence', documents: 5 },
    { id: 2, address: '456 Oak Ave', type: 'Investment Property', documents: 3 }
  ];
  res.json(properties);
});

// Finance routes
app.get('/api/finance', (req, res) => {
  const finances = [
    { id: 1, category: 'Banking', documents: 12, lastUpdated: '2024-01-15' },
    { id: 2, category: 'Investments', documents: 8, lastUpdated: '2024-01-10' },
    { id: 3, category: 'Tax Documents', documents: 15, lastUpdated: '2024-01-05' }
  ];
  res.json(finances);
});

// Referrals routes
app.get('/api/referrals', (req, res) => {
  const referrals = [
    { id: 1, name: 'Dr. Smith', category: 'Healthcare', contact: 'dr.smith@email.com' },
    { id: 2, name: 'ABC Plumbing', category: 'Home Services', contact: '555-0123' },
    { id: 3, name: 'Johnson & Associates', category: 'Legal', contact: 'info@johnson-law.com' }
  ];
  res.json(referrals);
});

app.post('/api/referrals', (req, res) => {
  const { name, category, contact } = req.body;
  const newReferral = {
    id: Date.now(),
    name,
    category,
    contact,
    createdAt: new Date().toISOString()
  };
  res.json(newReferral);
});

// Error handling middleware
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: 'Something went wrong!' });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

app.listen(PORT, () => {
  console.log(`🚀 Family Vault Server running on http://localhost:${PORT}`);
  console.log(`📋 API Health Check: http://localhost:${PORT}/api/health`);
});
