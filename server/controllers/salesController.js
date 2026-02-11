const Sale = require('../models/Sale');
const Product = require('../models/Product');
const Invoice = require('../models/Invoice');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');

exports.createSale = asyncHandler(async (req, res) => {
  const lastSale = await Sale.findOne().sort({ invoiceNumber: -1 });
  const invoiceNumber = (lastSale?.invoiceNumber || 1000) + 1;

  const normalizedItems = [];
  for (const item of req.body.items) {
    const product = await Product.findById(item.product);
    if (!product) return sendResponse(res, { statusCode: 400, success: false, message: 'Invalid product in invoice' });
    if (product.stockQuantity < item.quantity) return sendResponse(res, { statusCode: 400, success: false, message: `${product.name} out of stock` });

    product.stockQuantity -= item.quantity;
    await product.save();
    normalizedItems.push({
      product: product._id,
      quantity: item.quantity,
      price: product.sellingPrice,
      discount: item.discount || 0,
      gstPercent: product.gstPercent
    });
  }

  const sale = await Sale.create({ ...req.body, items: normalizedItems, soldBy: req.user._id, invoiceNumber });
  await Invoice.create({ sale: sale._id, businessLogoUrl: '/logo.png', businessGstNumber: 'GSTIN-XXXXX' });

  return sendResponse(res, { statusCode: 201, message: 'Sale created', data: sale });
});
