'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import AddRecordButton from '@/components/AddRecordButton';
import ProductForm from '@/components/ProductForm';
import { ColumnDef } from '@tanstack/react-table';

type Product = {
  id: string;
  name: string;
  description?: string;
  priceCents: number; // Updated to match Prisma schema
  sku: string;
  isActive: boolean;
  createdAt: string;
};

export default function ProductsPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Product[]>({
    queryKey: ['products'],
    queryFn: async () => (await fetch('/api/products')).json(),
  });

  const columns: ColumnDef<Product>[] = [
    { header: 'Name', accessorKey: 'name' },
    { header: 'SKU', accessorKey: 'sku' },
    { header: 'Description', accessorKey: 'description' },
    {
      header: 'Price',
      accessorKey: 'priceCents',
      cell: ({ getValue }) => {
        const priceCents = getValue() as number;
        return `$${(priceCents / 100).toFixed(2)}`; // Convert cents to dollars
      },
    },
    {
      header: 'Status',
      accessorKey: 'isActive',
      cell: ({ getValue }) => {
        const isActive = getValue() as boolean;
        return isActive ? 'Active' : 'Inactive';
      },
    },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading products.</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Products</h1>
        <AddRecordButton label="Product">
          <ProductForm onClose={() => {}} />
        </AddRecordButton>
      </div>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
