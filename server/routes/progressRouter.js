const express = require('express');
const { createProgress, getHabitById, analysisProgress } = require('../controller/progressController');
const { verifyUser } = require('../controller/userController');
const router = express.Router();
router.use(verifyUser);
router.post('/create', createProgress);
router.get('/:habitId', getHabitById);  
router.get('/analysis/:habitId', analysisProgress);
module.exports = router;