const validator = require('validator');

const isValidUrl = (url) => {
  return validator.isURL(url, {
    protocols: ['http', 'https'],
    require_protocol: true
  });
};

const sanitizeUrl = (url) => {
  return url.trim().toLowerCase();
};

module.exports = {
  isValidUrl,
  sanitizeUrl
};