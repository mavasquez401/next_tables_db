'use client';
import { useQuery } from '@tanstack/react-query';
import DataTable from '@/components/DataTable';
import AddRecordButton from '@/components/AddRecordButton';
import CollectionForm from '@/components/CollectionForm';
import CreateTableForm from '@/components/CreateTableForm';
import { ColumnDef } from '@tanstack/react-table';

type Field = {
  name: string;
  label: string;
  type: string;
};

type CollectionRecord = {
  id: string;
  data: Record<string, unknown>;
};

type Collection = {
  id: string;
  name: string;
  label: string;
  createdAt: string;
  fields?: Field[];
  records?: CollectionRecord[];
};

export default function CollectionsPage() {
  const {
    data = [],
    isLoading,
    error,
  } = useQuery<Collection[]>({
    queryKey: ['collections'],
    queryFn: async () => (await fetch('/api/collections')).json(),
  });

  const columns: ColumnDef<Collection>[] = [
    { header: 'Collection Name', accessorKey: 'name' },
    { header: 'Display Label', accessorKey: 'label' },
    { header: 'Created', accessorKey: 'createdAt' },
    {
      header: 'Fields Count',
      accessorKey: 'fields',
      cell: ({ getValue }) => {
        const fields = getValue() as Field[];
        return fields?.length || 0;
      },
    },
    {
      header: 'Records Count',
      accessorKey: 'records',
      cell: ({ getValue }) => {
        const records = getValue() as CollectionRecord[];
        return records?.length || 0;
      },
    },
  ];

  if (isLoading) return <div className="p-6">Loading…</div>;
  if (error) return <div className="p-6">Error loading collections.</div>;

  return (
    <div className="p-6 space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-semibold">Collections</h1>
          <p className="text-gray-600">
            Manage dynamic collections and their custom fields
          </p>
        </div>
        <div className="flex gap-3">
          <AddRecordButton label="Collection">
            <CollectionForm onClose={() => {}} />
          </AddRecordButton>
          <AddRecordButton label="Table">
            <CreateTableForm onClose={() => {}} />
          </AddRecordButton>
        </div>
      </div>
      <DataTable data={data} columns={columns} />
    </div>
  );
}
