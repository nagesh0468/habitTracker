const express = require('express');
const { createHabit, getHabit, updateHabit, deleteHabit } = require('../controller/habitController');
const { verifyUser } = require('../controller/userController');
const router = express.Router();

router.use(verifyUser);
router.post('/create', createHabit);
router.get('/hobbies', getHabit)
router.put('/update/:id', updateHabit)
router.delete('/delete/:id', deleteHabit)

module.exports = router;
