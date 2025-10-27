const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');
const auth = require('../middleware/auth');
const upload = require('../middleware/upload');

// Auth routes
router.post('/register', userController.register);
router.post('/login', userController.login);

// Protected routes
router.get('/profile', auth, userController.getProfile);
router.put('/profile', auth, userController.updateProfile);
router.post('/profile/picture', auth, upload.single('profilePicture'), userController.uploadProfilePicture);
router.post('/files/upload', auth, upload.single('file'), userController.uploadFile);
router.get('/files', auth, userController.getUserFiles);

module.exports = router;