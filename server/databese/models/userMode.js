const userSchema = require('../schemas/userSchema');
const {model} = require('mongoose');

const User = model('User', userSchema);

module.exports = User;