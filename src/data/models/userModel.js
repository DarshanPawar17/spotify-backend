const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  user: {
    type: String,
    require: [true , "enter user name"],
    unique: true
  },
  email: {
    type: String,
    require: true,
    unique: true
  },
  role: {
    type: String,
    enum: ['user','artist'],
    default: 'user'
  }
});

module.exports = mongoose.model('user',userSchema);