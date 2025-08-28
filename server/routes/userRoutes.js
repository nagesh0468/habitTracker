const express = require('express');
const { createUser, loginUser } = require('../controller/userController');
const router = express.Router();

// Route to create a new user
router.post('/register', createUser);
// Route to login a user
router.post('/login', loginUser);
module.exports = router;