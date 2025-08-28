const {Schema} = require('mongoose');

const habitsSchema = new Schema({
  userId : {
    type: Schema.Types.ObjectId,
    ref: 'User',
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  frequency: {
    type: String,
    required: true,
    enum: ['Daily', 'Weekly', 'Monthly']
  },
  startDate: {
    type: Date,
    default: Date.now
  },

})

module.exports = habitsSchema;