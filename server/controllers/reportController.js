const Sale = require('../models/Sale');
const Expense = require('../models/Expense');
const asyncHandler = require('../utils/asyncHandler');
const { sendResponse } = require('../utils/apiResponse');

const formatMap = {
  daily: '%Y-%m-%d',
  weekly: '%Y-%U',
  monthly: '%Y-%m'
};

exports.salesReport = asyncHandler(async (req, res) => {
  const period = req.query.period || 'daily';
  const dateFormat = formatMap[period] || formatMap.daily;
  const data = await Sale.aggregate([
    { $group: { _id: { $dateToString: { format: dateFormat, date: '$createdAt' } }, total: { $sum: '$grandTotal' } } },
    { $project: { _id: 0, period: '$_id', total: 1 } },
    { $sort: { period: 1 } }
  ]);
  return sendResponse(res, { data });
});

exports.expenseReport = asyncHandler(async (req, res) => {
  const data = await Expense.aggregate([{ $group: { _id: '$category', total: { $sum: '$amount' } } }]);
  return sendResponse(res, { data });
});

exports.profitLoss = asyncHandler(async (req, res) => {
  const [sales, expenses] = await Promise.all([
    Sale.aggregate([{ $group: { _id: null, total: { $sum: '$grandTotal' } } }]),
    Expense.aggregate([{ $group: { _id: null, total: { $sum: '$amount' } } }])
  ]);
  const totalSales = sales[0]?.total || 0;
  const totalExpenses = expenses[0]?.total || 0;
  return sendResponse(res, { data: { totalSales, totalExpenses, profit: totalSales - totalExpenses } });
});
