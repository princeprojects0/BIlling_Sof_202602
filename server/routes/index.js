const express = require('express');
const authRoutes = require('./authRoutes');
const buildCrudRoutes = require('./buildCrudRoutes');
const createCrudController = require('../controllers/crudController');
const Product = require('../models/Product');
const Customer = require('../models/Customer');
const Supplier = require('../models/Supplier');
const Expense = require('../models/Expense');
const Purchase = require('../models/Purchase');
const { productSchema, customerSchema, expenseSchema } = require('../validations/commonValidation');
const validateRequest = require('../middlewares/validateRequest');
const { protect, authorize } = require('../middlewares/authMiddleware');
const salesController = require('../controllers/salesController');
const purchaseController = require('../controllers/purchaseController');
const dashboardController = require('../controllers/dashboardController');
const reportController = require('../controllers/reportController');

const router = express.Router();

router.use('/auth', authRoutes);
router.use(protect);

const products = createCrudController(Product, { searchFields: ['name', 'sku', 'category'] });
router.use('/products', ((r) => {
  r.post('/', authorize('admin', 'staff'), validateRequest(productSchema), products.create);
  r.get('/', products.getAll);
  r.get('/:id', products.getOne);
  r.put('/:id', authorize('admin', 'staff'), validateRequest(productSchema.partial()), products.update);
  r.delete('/:id', authorize('admin'), products.remove);
  return r;
})(express.Router()));

const customers = createCrudController(Customer, { searchFields: ['name', 'email', 'phone'] });
router.use('/customers', ((r) => {
  r.post('/', validateRequest(customerSchema), customers.create);
  r.get('/', customers.getAll);
  r.get('/:id', customers.getOne);
  r.put('/:id', validateRequest(customerSchema.partial()), customers.update);
  r.delete('/:id', authorize('admin'), customers.remove);
  return r;
})(express.Router()));

const suppliers = createCrudController(Supplier, { searchFields: ['name', 'phone'] });
router.use('/suppliers', buildCrudRoutes(suppliers));

const expenses = createCrudController(Expense, { searchFields: ['category', 'notes'] });
router.use('/expenses', ((r) => {
  r.post('/', validateRequest(expenseSchema), expenses.create);
  r.get('/', expenses.getAll);
  r.get('/:id', expenses.getOne);
  r.put('/:id', validateRequest(expenseSchema.partial()), expenses.update);
  r.delete('/:id', authorize('admin'), expenses.remove);
  return r;
})(express.Router()));

const purchases = createCrudController(Purchase, { searchFields: ['status'] });
router.use('/purchases', ((r) => {
  r.post('/', purchaseController.createPurchase);
  r.get('/', purchases.getAll);
  r.get('/:id', purchases.getOne);
  r.put('/:id', purchases.update);
  r.delete('/:id', authorize('admin'), purchases.remove);
  return r;
})(express.Router()));

router.post('/sales', salesController.createSale);
router.get('/dashboard/summary', dashboardController.summary);
router.get('/reports/sales', reportController.salesReport);
router.get('/reports/expenses', reportController.expenseReport);
router.get('/reports/profit-loss', reportController.profitLoss);

module.exports = router;
