import { EntityManager } from '@/components/entity-manager';

export default function PurchasesPage() {
  return <EntityManager title="Purchases" endpoint="/purchases" fields={["supplier", "items", "totalAmount", "status"]} />;
}
