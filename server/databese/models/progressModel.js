const progressSchema = require('../schemas/habitProgrssShema')
const { model } = require('mongoose');
const Progress = model('Progress', progressSchema);
module.exports = Progress;


