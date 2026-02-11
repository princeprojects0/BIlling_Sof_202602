const Purchase = require('../models/Purchase');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');

exports.createPurchase = asyncHandler(async (req, res) => {
  for (const row of req.body.items || []) {
    const product = await Product.findById(row.product);
    if (product) {
      product.stockQuantity += Number(row.quantity || 0);
      if (row.costPrice) product.costPrice = row.costPrice;
      await product.save();
    }
  }

  const purchase = await Purchase.create({ ...req.body, purchasedBy: req.user._id });
  return sendResponse(res, { statusCode: 201, message: 'Purchase created', data: purchase });
});
