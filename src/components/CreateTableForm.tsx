'use client';
import { useState } from 'react';
import { useQueryClient } from '@tanstack/react-query';

interface Field {
  name: string;
  label: string;
  type: 'STRING' | 'NUMBER' | 'BOOLEAN' | 'DATE' | 'CURRENCY';
  required: boolean;
  unique: boolean;
}

interface CreateTableFormProps {
  onClose: () => void;
}

export default function CreateTableForm({ onClose }: CreateTableFormProps) {
  const [formData, setFormData] = useState({
    name: '',
    label: '',
  });
  const [fields, setFields] = useState<Field[]>([
    { name: '', label: '', type: 'STRING', required: false, unique: false },
  ]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const queryClient = useQueryClient();

  const addField = () => {
    setFields([
      ...fields,
      { name: '', label: '', type: 'STRING', required: false, unique: false },
    ]);
  };

  const removeField = (index: number) => {
    if (fields.length > 1) {
      setFields(fields.filter((_, i) => i !== index));
    }
  };

  const updateField = (index: number, field: Partial<Field>) => {
    const newFields = [...fields];
    newFields[index] = { ...newFields[index], ...field };
    setFields(newFields);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // First create the collection
      const collectionResponse = await fetch('/api/collections', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });

      if (!collectionResponse.ok) {
        const error = await collectionResponse.json();
        throw new Error(
          `Failed to create collection: ${JSON.stringify(error)}`
        );
      }

      const collection = await collectionResponse.json();

      // Then create all the fields
      const fieldPromises = fields.map((field) =>
        fetch('/api/fields', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify({
            ...field,
            collectionId: collection.id,
          }),
        })
      );

      await Promise.all(fieldPromises);

      // Invalidate and refetch collections data
      queryClient.invalidateQueries({ queryKey: ['collections'] });
      onClose();

      // Reset form
      setFormData({ name: '', label: '' });
      setFields([
        { name: '', label: '', type: 'STRING', required: false, unique: false },
      ]);

      alert('Table created successfully!');
    } catch (error) {
      alert(`Error: ${error}`);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {/* Collection Details */}
      <div className="space-y-4">
        <h3 className="text-lg font-medium text-gray-900">Table Information</h3>

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Table Name (Slug) *
          </label>
          <input
            type="text"
            id="name"
            required
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., blog-posts, products, events"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            Use lowercase letters, numbers, and hyphens only
          </p>
        </div>

        <div>
          <label
            htmlFor="label"
            className="block text-sm font-medium text-gray-700 mb-1"
          >
            Display Label *
          </label>
          <input
            type="text"
            id="label"
            required
            value={formData.label}
            onChange={(e) =>
              setFormData({ ...formData, label: e.target.value })
            }
            placeholder="e.g., Blog Posts, Products, Events"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <p className="text-xs text-gray-500 mt-1">
            This is the human-readable name that will be displayed
          </p>
        </div>
      </div>

      {/* Fields */}
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-medium text-gray-900">Table Fields</h3>
          <button
            type="button"
            onClick={addField}
            className="text-sm bg-blue-600 text-white px-3 py-1 rounded-md hover:bg-blue-700"
          >
            + Add Field
          </button>
        </div>

        {fields.map((field, index) => (
          <div
            key={index}
            className="border border-gray-200 rounded-lg p-4 space-y-3"
          >
            <div className="flex justify-between items-center">
              <h4 className="text-sm font-medium text-gray-700">
                Field {index + 1}
              </h4>
              {fields.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeField(index)}
                  className="text-red-600 hover:text-red-800 text-sm"
                >
                  Remove
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Field Name *
                </label>
                <input
                  type="text"
                  required
                  value={field.name}
                  onChange={(e) => updateField(index, { name: e.target.value })}
                  placeholder="e.g., title, price, date"
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Display Label *
                </label>
                <input
                  type="text"
                  required
                  value={field.label}
                  onChange={(e) =>
                    updateField(index, { label: e.target.value })
                  }
                  placeholder="e.g., Title, Price, Date"
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-medium text-gray-700 mb-1">
                  Field Type *
                </label>
                <select
                  value={field.type}
                  onChange={(e) =>
                    updateField(index, {
                      type: e.target.value as Field['type'],
                    })
                  }
                  className="w-full px-2 py-1 text-sm border border-gray-300 rounded-md focus:outline-none focus:ring-1 focus:ring-blue-500"
                >
                  <option value="STRING">Text</option>
                  <option value="NUMBER">Number</option>
                  <option value="BOOLEAN">Yes/No</option>
                  <option value="DATE">Date</option>
                  <option value="CURRENCY">Currency</option>
                </select>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id={`required-${index}`}
                  checked={field.required}
                  onChange={(e) =>
                    updateField(index, { required: e.target.checked })
                  }
                  className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor={`required-${index}`}
                  className="ml-2 text-xs text-gray-700"
                >
                  Required
                </label>
              </div>

              <div className="flex items-center">
                <input
                  type="checkbox"
                  id={`unique-${index}`}
                  checked={field.unique}
                  onChange={(e) =>
                    updateField(index, { unique: e.target.checked })
                  }
                  className="h-3 w-3 text-blue-600 focus:ring-blue-500 border-gray-300 rounded"
                />
                <label
                  htmlFor={`unique-${index}`}
                  className="ml-2 text-xs text-gray-700"
                >
                  Unique
                </label>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Submit Buttons */}
      <div className="flex gap-3 pt-4">
        <button
          type="submit"
          disabled={isSubmitting}
          className="flex-1 bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 disabled:opacity-50"
        >
          {isSubmitting ? 'Creating Table...' : 'Create Table'}
        </button>
        <button
          type="button"
          onClick={onClose}
          className="flex-1 bg-gray-300 text-gray-700 py-2 px-4 rounded-md hover:bg-gray-400"
        >
          Cancel
        </button>
      </div>
    </form>
  );
}
