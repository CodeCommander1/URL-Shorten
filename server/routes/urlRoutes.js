const express = require('express');
const { nanoid } = require('nanoid');
const Url = require('../models/Url');
const { isValidUrl, sanitizeUrl } = require('../utils/validators');
const { shortenLimiter } = require('../middleware/rateLimiter');

const router = express.Router();

// POST /api/shorten - Create shortened URL
router.post('/shorten', shortenLimiter, async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({ 
        error: 'Original URL is required' 
      });
    }

    const sanitizedUrl = sanitizeUrl(originalUrl);

    if (!isValidUrl(sanitizedUrl)) {
      return res.status(400).json({ 
        error: 'Please provide a valid URL with http:// or https://' 
      });
    }

    // Check if URL already exists
    let existingUrl = await Url.findOne({ originalUrl: sanitizedUrl });
    if (existingUrl) {
      return res.json({
        originalUrl: existingUrl.originalUrl,
        shortCode: existingUrl.shortCode,
        shortUrl: `${process.env.BASE_URL}/${existingUrl.shortCode}`,
        clicks: existingUrl.clicks,
        createdAt: existingUrl.createdAt
      });
    }

    // Generate unique short code
    let shortCode;
    let isUnique = false;
    let attempts = 0;
    const maxAttempts = 5;

    while (!isUnique && attempts < maxAttempts) {
      shortCode = nanoid(6);
      const existing = await Url.findOne({ shortCode });
      if (!existing) {
        isUnique = true;
      }
      attempts++;
    }

    if (!isUnique) {
      return res.status(500).json({ 
        error: 'Unable to generate unique short code. Please try again.' 
      });
    }

    // Create new URL document
    const newUrl = new Url({
      originalUrl: sanitizedUrl,
      shortCode
    });

    await newUrl.save();

    res.status(201).json({
      originalUrl: newUrl.originalUrl,
      shortCode: newUrl.shortCode,
      shortUrl: `${process.env.BASE_URL}/${newUrl.shortCode}`,
      clicks: newUrl.clicks,
      createdAt: newUrl.createdAt
    });

  } catch (error) {
    console.error('Error creating short URL:', error);
    res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
});

// GET /api/urls - Get all URLs (for admin)
router.get('/urls', async (req, res) => {
  try {
    const urls = await Url.find()
      .sort({ createdAt: -1 })
      .limit(100); // Limit to prevent large responses

    const urlsWithFullData = urls.map(url => ({
      _id: url._id,
      originalUrl: url.originalUrl,
      shortCode: url.shortCode,
      shortUrl: `${process.env.BASE_URL}/${url.shortCode}`,
      clicks: url.clicks,
      createdAt: url.createdAt
    }));

    res.json(urlsWithFullData);
  } catch (error) {
    console.error('Error fetching URLs:', error);
    res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
});

module.exports = router;