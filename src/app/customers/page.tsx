'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import AddRecordButton from '@/components/AddRecordButton';
import CustomerForm from '@/components/CustomerForm';
import { ColumnDef } from '@tanstack/react-table';

type Customer = { id: string; name: string; email: string; phone?: string };

export default function CustomersPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Customer[]>({
    queryKey: ['customers'],
    queryFn: async () => (await fetch('/api/customers')).json(),
  });

  const columns: ColumnDef<Customer>[] = [
    { header: 'Name', accessorKey: 'name' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Phone', accessorKey: 'phone' },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading customers.</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Customers</h1>
        <AddRecordButton label="Customer">
          <CustomerForm onClose={() => {}} />
        </AddRecordButton>
      </div>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
