const mongoose = require('mongoose');

const supplierSchema = new mongoose.Schema({
  name: { type: String, required: true, index: true },
  email: String,
  phone: String,
  address: String,
  gstNumber: String
}, { timestamps: true });

module.exports = mongoose.model('Supplier', supplierSchema);
