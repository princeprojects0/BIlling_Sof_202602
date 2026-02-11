const Sale = require('../models/Sale');
const Purchase = require('../models/Purchase');
const Expense = require('../models/Expense');
const Product = require('../models/Product');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');

exports.summary = asyncHandler(async (req, res) => {
  const start = new Date();
  start.setHours(0, 0, 0, 0);

  const [salesToday, salesAll, purchasesAll, expensesAll, lowStock, recentSales, recentPurchases] = await Promise.all([
    Sale.aggregate([{ $match: { createdAt: { $gte: start } } }, { $group: { _id: null, total: { $sum: '$grandTotal' } } }]),
    Sale.aggregate([{ $group: { _id: null, total: { $sum: '$grandTotal' } } }]),
    Purchase.aggregate([{ $group: { _id: null, total: { $sum: '$totalAmount' } } }]),
    Expense.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }]),
    Product.find({ $expr: { $lte: ['$stockQuantity', '$lowStockThreshold'] } }).limit(10),
    Sale.find().sort({ createdAt: -1 }).limit(5),
    Purchase.find().sort({ createdAt: -1 }).limit(5)
  ]);

  const transactions = [
    ...recentSales.map((s) => ({ type: 'Sale', amount: s.grandTotal, date: s.createdAt, reference: `INV-${s.invoiceNumber}` })),
    ...recentPurchases.map((p) => ({ type: 'Purchase', amount: p.totalAmount, date: p.createdAt, reference: p._id.toString() }))
  ].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 8);

  return sendResponse(res, {
    data: {
      totalSalesToday: salesToday[0]?.total || 0,
      totalRevenue: salesAll[0]?.total || 0,
      totalPurchases: purchasesAll[0]?.total || 0,
      totalExpenses: expensesAll[0]?.total || 0,
      lowStockAlerts: lowStock,
      recentTransactions: transactions
    }
  });
});
