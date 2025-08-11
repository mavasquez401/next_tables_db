'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import AddRecordButton from '@/components/AddRecordButton';
import EmployeeForm from '@/components/EmployeeForm';
import { ColumnDef } from '@tanstack/react-table';

type Employee = {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  role: string;
  active: boolean;
  createdAt: string;
};

export default function EmployeesPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Employee[]>({
    queryKey: ['employees'],
    queryFn: async () => (await fetch('/api/employees')).json(),
  });

  const columns: ColumnDef<Employee>[] = [
    { header: 'First Name', accessorKey: 'firstName' },
    { header: 'Last Name', accessorKey: 'lastName' },
    { header: 'Email', accessorKey: 'email' },
    { header: 'Role', accessorKey: 'role' },
    {
      header: 'Status',
      accessorKey: 'active',
      cell: ({ getValue }) => {
        const active = getValue() as boolean;
        return active ? 'Active' : 'Inactive';
      },
    },
    { header: 'Hire Date', accessorKey: 'createdAt' },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading employees.</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Employees</h1>
        <AddRecordButton label="Employee">
          <EmployeeForm onClose={() => {}} />
        </AddRecordButton>
      </div>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
