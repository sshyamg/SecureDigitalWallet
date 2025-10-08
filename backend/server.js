// Minimal HTTPS Express backend for /api/users/update-profile
const fs = require('fs');
const path = require('path');
const https = require('https');
const express = require('express');
const multer = require('multer');

const app = express();

// Multer for multipart/form-data with 2MB limit
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 2 * 1024 * 1024 },
});

// PUT /api/users/update-profile expects form-data: name, aadharNumber, currentAadharNumber, optional document
app.put('/api/users/update-profile', upload.single('document'), async (req, res) => {
  try {
    const { name, aadharNumber, currentAadharNumber } = req.body;

    if (!name || !name.trim()) {
      return res.status(400).json({ error: 'Name cannot be empty' });
    }
    if (!/^\d{12}$/.test(aadharNumber || '')) {
      return res.status(400).json({ error: 'Invalid Aadhaar Number. Must be 12 digits.' });
    }
    if (!/^\d{12}$/.test(currentAadharNumber || '')) {
      return res.status(400).json({ error: 'Invalid current Aadhaar Number. Must be 12 digits.' });
    }

    const fileInfo = req.file
      ? { filename: req.file.originalname, size: req.file.size, mimetype: req.file.mimetype }
      : null;

    // TODO: persist to your datastore
    console.log('Update request:', { name, aadharNumber, currentAadharNumber, fileInfo });

    return res.json({ message: 'Profile updated successfully' });
  } catch (err) {
    console.error('Update error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

const certDir = path.join(__dirname, '..', '.cert');
const options = {
  key: fs.readFileSync(path.join(certDir, 'dev-key.pem')),
  cert: fs.readFileSync(path.join(certDir, 'dev-cert.pem')),
};

https.createServer(options, app).listen(3000, '0.0.0.0', () => {
  console.log('HTTPS backend listening on https://localhost:3000');
});