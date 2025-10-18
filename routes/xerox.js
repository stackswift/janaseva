const express = require('express');
const multer = require('multer');
const path = require('path');
const XeroxRequest = require('../models/XeroxRequest');
const router = express.Router();

// Set up multer to handle multiple files
const storage = multer.diskStorage({
  destination: (req, file, cb) => cb(null, 'uploads/'),
  filename: (req, file, cb) => cb(null, Date.now() + '-' + file.originalname)
});
const allowedTypes = ['image/jpeg', 'image/png', 'application/pdf'];
const upload = multer({
  storage,
  limits: { fileSize: 5 * 1024 * 1024, files: 10 },
  fileFilter: (req, file, cb) => {
    if (allowedTypes.includes(file.mimetype)) cb(null, true);
    else cb(new Error('Only JPG, PNG, and PDF files are allowed!'));
  }
});

// Handle Xerox form POST
router.post('/xerox', upload.array('xeroxFiles', 10), async (req, res) => {
  try {
    const { userName, mobileNumber, serviceType } = req.body;

    // Get copies and xeroxType for each file (sent as copies-0, xeroxType-0, etc.)
    const files = req.files.map((file, idx) => ({
      filename: file.filename,
      originalname: file.originalname,
      path: file.path,
      copies: req.body[`copies-${idx}`],
      xeroxType: req.body[`xeroxType-${idx}`]
    }));

    await XeroxRequest.create({
      userName,
      mobileNumber,
      serviceType,
      files
    });

    // For AJAX: send JSON, for normal form: redirect or HTML
    const message = serviceType === 'passport' ? 'Passport photo request submitted!' : 'Xerox request submitted!';
    res.json({ success: true, message });
  } catch (e) {
    console.error(e);
    res.status(500).json({ success: false, message: 'Could not process request' });
  }
});

module.exports = router;