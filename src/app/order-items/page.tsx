'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import { ColumnDef } from '@tanstack/react-table';

type OrderItem = {
  id: string;
  orderId: string;
  productId: string;
  quantity: number;
  lineCents: number;
  product?: { name: string; sku: string };
};

export default function OrderItemsPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<OrderItem[]>({
    queryKey: ['order-items'],
    queryFn: async () => (await fetch('/api/order-items')).json(),
  });

  const columns: ColumnDef<OrderItem>[] = [
    { header: 'Order Item ID', accessorKey: 'id' },
    { header: 'Order ID', accessorKey: 'orderId' },
    { header: 'Product', accessorKey: 'product.name' },
    { header: 'SKU', accessorKey: 'product.sku' },
    { header: 'Quantity', accessorKey: 'quantity' },
    {
      header: 'Line Total',
      accessorKey: 'lineCents',
      cell: ({ getValue }) => {
        const lineCents = getValue() as number;
        return `$${(lineCents / 100).toFixed(2)}`;
      },
    },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading order items.</div>;

  return (
    <div className="p-6 space-y-4">
      <h1 className="text-2xl font-semibold">Order Items</h1>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
