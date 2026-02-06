const express = require('express');
const router = express.Router();
const { register, login, getMe, updateProfile } = require('../controllers/authController');
const auth = require('../middleware/auth');

// Public Routes
router.post('/register', register);
router.post('/login', login);

// Protected Routes
router.get('/me', auth, getMe);
router.put('/profile', auth, updateProfile);

module.exports = router;
