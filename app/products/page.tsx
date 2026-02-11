import { EntityManager } from '@/components/entity-manager';

export default function ProductsPage() {
  return <EntityManager title="Products" endpoint="/products" fields={["name", "sku", "category", "stockQuantity", "costPrice", "sellingPrice", "gstPercent", "lowStockThreshold"]} />;
}
