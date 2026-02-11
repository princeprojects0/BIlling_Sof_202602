import { EntityManager } from '@/components/entity-manager';

export default function ExpensesPage() {
  return <EntityManager title="Expenses" endpoint="/expenses" fields={["category", "amount", "date", "notes"]} />;
}
