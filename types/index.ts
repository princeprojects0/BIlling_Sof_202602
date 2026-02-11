export type UserRole = 'admin' | 'staff';

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
}

export interface Product {
  _id: string;
  name: string;
  sku: string;
  category: string;
  stockQuantity: number;
  costPrice: number;
  sellingPrice: number;
  gstPercent: number;
  lowStockThreshold: number;
}

export interface DashboardMetrics {
  totalSalesToday: number;
  totalRevenue: number;
  totalPurchases: number;
  totalExpenses: number;
  lowStockAlerts: Product[];
  recentTransactions: Array<{ type: string; amount: number; date: string; reference: string }>;
}
