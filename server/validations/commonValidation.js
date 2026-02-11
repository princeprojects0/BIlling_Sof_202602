const { z } = require('zod');

const productSchema = z.object({
  name: z.string(),
  sku: z.string(),
  category: z.string(),
  stockQuantity: z.coerce.number().min(0),
  costPrice: z.coerce.number().min(0),
  sellingPrice: z.coerce.number().min(0),
  gstPercent: z.coerce.number().min(0).default(0),
  lowStockThreshold: z.coerce.number().min(0).default(5)
});

const customerSchema = z.object({
  name: z.string(),
  email: z.string().email().optional().or(z.literal('')),
  phone: z.string().optional(),
  gstNumber: z.string().optional(),
  billingAddress: z.string().optional()
});

const expenseSchema = z.object({
  category: z.string(),
  amount: z.coerce.number().min(0),
  date: z.coerce.date(),
  notes: z.string().optional()
});

module.exports = { productSchema, customerSchema, expenseSchema };
