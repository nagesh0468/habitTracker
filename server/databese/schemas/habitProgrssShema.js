const {Schema} = require('mongoose');

const progressSchema = new Schema({
  habitId: {
    type: Schema.Types.ObjectId,
    ref: 'Habit',
    required: true
  },
  progressData : {
      type : Date,
      required: true,
       validate: {
      validator: (date) => date <= new Date(), 
      message: "Progress cannot be marked for future dates."
    }
  },
  status: {
    type: String,
    required: true,
    enum: ['Completed', 'Missed', 'In Progress'],
    default: 'In Progress'
  }
  
},
{
  timestamps: true
});

progressSchema.index({ habitId: 1, progressDate: 1 }, { unique: true });

module.exports = progressSchema;