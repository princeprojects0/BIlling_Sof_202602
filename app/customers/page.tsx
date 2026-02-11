import { EntityManager } from '@/components/entity-manager';

export default function CustomersPage() {
  return <EntityManager title="Customers" endpoint="/customers" fields={["name", "email", "phone", "gstNumber", "billingAddress"]} />;
}
