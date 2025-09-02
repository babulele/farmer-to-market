const jwt = require('jsonwebtoken');
const { User } = require('../models');
const logger = require('../utils/logger');

// Middleware to verify JWT token
exports.auth = async (req, res, next) => {
  // Get token from header
  const token = req.header('x-auth-token');

  // Check if no token
  if (!token) {
    return res.status(401).json({ errors: [{ msg: 'No token, authorization denied' }] });
  }

  try {
    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Check if user still exists
    const user = await User.findByPk(decoded.user.id, {
      attributes: { exclude: ['password', 'otp', 'otpExpires'] },
    });

    if (!user) {
      return res.status(401).json({ errors: [{ msg: 'Token is not valid' }] });
    }

    // Add user from payload
    req.user = user;
    next();
  } catch (err) {
    logger.error('Auth middleware error:', err);
    if (err.name === 'TokenExpiredError') {
      return res.status(401).json({ errors: [{ msg: 'Token has expired' }] });
    }
    res.status(401).json({ errors: [{ msg: 'Token is not valid' }] });
  }
};

// Middleware to check user roles
exports.authorize = (...roles) => {
  return (req, res, next) => {
    if (!roles.includes(req.user.userType)) {
      return res.status(403).json({
        errors: [{ msg: 'User is not authorized to access this route' }],
      });
    }
    next();
  };
};

// Middleware to check if user is verified
exports.checkVerified = (req, res, next) => {
  if (!req.user.isVerified) {
    return res.status(403).json({
      errors: [{ msg: 'Please verify your phone number first' }],
    });
  }
  next();
};
