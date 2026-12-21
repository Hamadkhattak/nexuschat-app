const jwt = require('jsonwebtoken');
const Business = require('../models/Business');
const { isDemoMode, JWT_SECRET, getDemoStore } = require('../demoStore');

const authenticate = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return res.status(401).json({ error: 'No token provided' });
    }

    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);

    if (isDemoMode()) {
      const store = getDemoStore();
      const business = store.businesses.find((b) => b._id === decoded.id);
      if (!business) {
        return res.status(401).json({ error: 'Business not found' });
      }
      req.business = {
        _id: business._id,
        name: business.name,
        email: business.email,
      };
      return next();
    }

    const business = await Business.findById(decoded.id);
    if (!business) {
      return res.status(401).json({ error: 'Business not found' });
    }

    req.business = business;
    next();
  } catch (err) {
    return res.status(401).json({ error: 'Invalid or expired token' });
  }
};

module.exports = { authenticate };
