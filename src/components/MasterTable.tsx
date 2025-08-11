'use client';
import { useQuery } from '@tanstack/react-query';
import { useState } from 'react';

interface Collection {
  id: string;
  name: string;
  label: string;
  fields: Field[];
  records: CollectionRecord[];
}

interface Field {
  id: string;
  name: string;
  label: string;
  type: string;
}

interface CollectionRecord {
  id: string;
  data: Record<string, string | number | boolean | null>;
}

export default function MasterTable() {
  const [selectedCollection, setSelectedCollection] = useState<string>('all');
  const [searchTerm, setSearchTerm] = useState('');

  const {
    data: collections = [],
    isLoading,
    error,
  } = useQuery<Collection[]>({
    queryKey: ['collections'],
    queryFn: async () => (await fetch('/api/collections')).json(),
  });

  if (isLoading) return <div className="p-6">Loading master table...</div>;
  if (error) return <div className="p-6">Error loading master table.</div>;

  // Get all records from all collections
  const allRecords = collections.flatMap((collection) =>
    collection.records.map((record) => ({
      ...record,
      _collectionName: collection.label,
      _collectionSlug: collection.name,
    }))
  );

  // Filter records based on search term
  const filteredRecords = allRecords.filter((record) => {
    if (!searchTerm) return true;

    const searchLower = searchTerm.toLowerCase();

    // Search in collection name
    if (record._collectionName.toLowerCase().includes(searchLower)) return true;

    // Search in record data
    return Object.values(record.data).some((value) =>
      String(value).toLowerCase().includes(searchLower)
    );
  });

  // Filter by selected collection
  const displayRecords =
    selectedCollection === 'all'
      ? filteredRecords
      : filteredRecords.filter(
          (record) => record._collectionSlug === selectedCollection
        );

  return (
    <div className="p-6 space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Master Table</h1>
        <p className="text-gray-600">
          View all data across all collections in one place
        </p>
      </div>

      {/* Controls */}
      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search across all data..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <select
          value={selectedCollection}
          onChange={(e) => setSelectedCollection(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="all">All Collections</option>
          {collections.map((collection) => (
            <option key={collection.id} value={collection.name}>
              {collection.label}
            </option>
          ))}
        </select>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="bg-blue-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-blue-600">
            {collections.length}
          </div>
          <div className="text-sm text-gray-600">Collections</div>
        </div>
        <div className="bg-green-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-green-600">
            {allRecords.length}
          </div>
          <div className="text-sm text-gray-600">Total Records</div>
        </div>
        <div className="bg-purple-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-purple-600">
            {displayRecords.length}
          </div>
          <div className="text-sm text-gray-600">Filtered Records</div>
        </div>
        <div className="bg-orange-50 p-4 rounded-lg">
          <div className="text-2xl font-bold text-orange-600">
            {collections.reduce((total, col) => total + col.fields.length, 0)}
          </div>
          <div className="text-sm text-gray-600">Total Fields</div>
        </div>
      </div>

      {/* Master Table */}
      <div className="bg-white rounded-lg shadow overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Collection
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Record ID
                </th>
                {collections.length > 0 &&
                  collections[0].fields.length > 0 &&
                  collections[0].fields.map((field) => (
                    <th
                      key={field.id}
                      className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                    >
                      {field.label}
                    </th>
                  ))}
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {displayRecords.map((record, index) => (
                <tr
                  key={`${record._collectionSlug}-${record.id}`}
                  className={index % 2 === 0 ? 'bg-white' : 'bg-gray-50'}
                >
                  <td className="px-6 py-4 whitespace-nowrap">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                      {record._collectionName}
                    </span>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {record.id.slice(0, 8)}...
                  </td>
                  {collections.length > 0 &&
                    collections[0].fields.length > 0 &&
                    collections[0].fields.map((field) => (
                      <td
                        key={field.id}
                        className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                      >
                        {record.data[field.name] || '-'}
                      </td>
                    ))}
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <button className="text-blue-600 hover:text-blue-900 mr-3">
                      View
                    </button>
                    <button className="text-green-600 hover:text-green-900">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* No Results */}
        {displayRecords.length === 0 && (
          <div className="text-center py-12">
            <div className="text-gray-500 text-lg">No records found</div>
            <div className="text-gray-400 text-sm mt-2">
              Try adjusting your search or collection filter
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
