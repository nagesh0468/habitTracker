const {Schema} = require('mongoose');

const userSchema = new Schema({
  name : {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6,
    select: false 
  },
}, 
{
  timestamps: true
}
);

module.exports = userSchema;