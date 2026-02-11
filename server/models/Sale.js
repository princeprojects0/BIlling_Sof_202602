const mongoose = require('mongoose');

const saleItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: 'Product', required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  discount: { type: Number, default: 0 },
  gstPercent: { type: Number, default: 0 }
}, { _id: false });

const saleSchema = new mongoose.Schema({
  invoiceNumber: { type: Number, unique: true, index: true },
  customer: { type: mongoose.Schema.Types.ObjectId, ref: 'Customer', required: true },
  items: [saleItemSchema],
  subtotal: Number,
  taxAmount: Number,
  discount: Number,
  grandTotal: { type: Number, required: true },
  paymentStatus: { type: String, enum: ['Paid', 'Pending'], default: 'Paid' },
  soldBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' }
}, { timestamps: true });

saleSchema.index({ createdAt: -1 });

module.exports = mongoose.model('Sale', saleSchema);
