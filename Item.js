const mongoose = require('mongoose');

const ItemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String },
  location: { type: String },
  status: { type: String, enum: ['lost','found'], default: 'lost' },
  foundAt: { type: Date },
  createdAt: { type: Date, default: Date.now },
  userId: { 
    type: mongoose.Schema.Types.ObjectId, 
    ref: "User",
    required: true 
  }
});

module.exports = mongoose.model('Item', ItemSchema);
