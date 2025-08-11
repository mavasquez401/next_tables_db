'use client';
import AddRecordButton from './AddRecordButton';
import CreateTableForm from './CreateTableForm';

export default function Navigation() {
  return (
    <nav className="flex gap-2 p-4 items-center">
      <div className="flex gap-2 flex-1">
        {[
          { href: '/', label: 'Dashboard' },
          { href: '/customers', label: 'Customers' },
          { href: '/products', label: 'Products' },
          { href: '/orders', label: 'Orders' },
          { href: '/order-items', label: 'Order Items' },
          { href: '/employees', label: 'Employees' },
          { href: '/collections', label: 'Collections' },
          { href: '/master-table', label: 'Master Table' },
        ].map((l) => (
          <a
            key={l.href}
            href={l.href}
            className="bg-blue-600 text-white px-3 py-2 rounded-xl hover:bg-blue-700"
          >
            {l.label}
          </a>
        ))}
      </div>

      {/* Create New Table Button */}
      <AddRecordButton label="Table">
        <CreateTableForm onClose={() => {}} />
      </AddRecordButton>
    </nav>
  );
}
