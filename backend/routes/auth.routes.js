const express = require('express');
const router = express.Router();
const { check } = require('express-validator');
const authController = require('../controllers/auth.controller');
const auth = require('../middleware/auth.middleware');

// @route   POST api/auth/register
// @desc    Register a new user
// @access  Public
router.post(
  '/register',
  [
    check('phoneNumber', 'Please include a valid phone number').isMobilePhone(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
    check('userType', 'Please specify user type').isIn(['farmer', 'buyer', 'admin']),
    check('name', 'Name is required').not().isEmpty(),
  ],
  authController.register
);

// @route   POST api/auth/login
// @desc    Authenticate user & get token
// @access  Public
router.post(
  '/login',
  [
    check('phoneNumber', 'Please include a valid phone number').isMobilePhone(),
    check('password', 'Password is required').exists(),
  ],
  authController.login
);

// @route   GET api/auth/me
// @desc    Get current user's profile
// @access  Private
router.get('/me', auth, authController.getMe);

// @route   POST api/auth/verify-otp
// @desc    Verify OTP for phone verification
// @access  Public
router.post(
  '/verify-otp',
  [
    check('phoneNumber', 'Please include a valid phone number').isMobilePhone(),
    check('otp', 'OTP is required').not().isEmpty(),
  ],
  authController.verifyOtp
);

// @route   POST api/auth/resend-otp
// @desc    Resend OTP for phone verification
// @access  Public
router.post(
  '/resend-otp',
  [check('phoneNumber', 'Please include a valid phone number').isMobilePhone()],
  authController.resendOtp
);

// @route   POST api/auth/forgot-password
// @desc    Request password reset
// @access  Public
router.post(
  '/forgot-password',
  [check('phoneNumber', 'Please include a valid phone number').isMobilePhone()],
  authController.forgotPassword
);

// @route   POST api/auth/reset-password
// @desc    Reset user password
// @access  Public
router.post(
  '/reset-password',
  [
    check('token', 'Token is required').not().isEmpty(),
    check('password', 'Please enter a password with 6 or more characters').isLength({ min: 6 }),
  ],
  authController.resetPassword
);

module.exports = router;
