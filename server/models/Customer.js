const mongoose = require('mongoose');

const customerSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  email: { type: String, trim: true },
  phone: { type: String, index: true },
  gstNumber: String,
  billingAddress: String
}, { timestamps: true });

module.exports = mongoose.model('Customer', customerSchema);
