const habitSchema = require('../schemas/habitSchema');
const { model } = require('mongoose');
const Habit = model('Habit', habitSchema);
module.exports = Habit;
