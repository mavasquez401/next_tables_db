'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

type Order = {
  id: string;
  customerId: string;
  status: string;
  totalCents: number;
  createdAt: string;
  customer?: { name: string; email: string };
};

export default function OrdersPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Order[]>({
    queryKey: ['orders'],
    queryFn: async () => (await fetch('/api/orders')).json(),
  });

  const columns: ColumnDef<Order>[] = [
    { header: 'Order ID', accessorKey: 'id' },
    { header: 'Customer', accessorKey: 'customer.name' },
    { header: 'Status', accessorKey: 'status' },
    {
      header: 'Total',
      accessorKey: 'totalCents',
      cell: ({ getValue }) => {
        const totalCents = getValue() as number;
        return `$${(totalCents / 100).toFixed(2)}`;
      },
    },
    { header: 'Date', accessorKey: 'createdAt' },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading orders.</div>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Orders</h1>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
