const mongoose = require('mongoose');

const invoiceSchema = new mongoose.Schema({
  sale: { type: mongoose.Schema.Types.ObjectId, ref: 'Sale', required: true, unique: true },
  businessLogoUrl: String,
  businessGstNumber: String,
  taxBreakdown: [{ rate: Number, amount: Number }],
  pdfUrl: String
}, { timestamps: true });

module.exports = mongoose.model('Invoice', invoiceSchema);
