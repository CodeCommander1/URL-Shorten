const express = require('express');
const Url = require('../models/Url');

const router = express.Router();

// GET /:shortcode - Redirect to original URL
router.get('/:shortCode', async (req, res) => {
  try {
    const { shortCode } = req.params;

    if (!shortCode || shortCode.length !== 6) {
      return res.status(404).json({ 
        error: 'Invalid short code' 
      });
    }

    const url = await Url.findOne({ shortCode });

    if (!url) {
      return res.status(404).json({ 
        error: 'Short URL not found' 
      });
    }

    // Increment click count
    await Url.findByIdAndUpdate(url._id, { 
      $inc: { clicks: 1 } 
    });

    // Redirect to original URL
    res.redirect(301, url.originalUrl);

  } catch (error) {
    console.error('Error redirecting:', error);
    res.status(500).json({ 
      error: 'Internal server error' 
    });
  }
});

module.exports = router;