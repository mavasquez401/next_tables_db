export default function HomePage() {
  return (
    <div className="p-6 space-y-4">
      <h1 className="text-3xl font-bold">Next.js Tables Dashboard</h1>
      <p className="text-gray-600">
        Welcome to your data management system. Use the navigation above to
        explore different sections.
      </p>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-8">
        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold text-lg">Customers</h3>
          <p className="text-gray-600">
            Manage customer information and details
          </p>
        </div>
        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold text-lg">Products</h3>
          <p className="text-gray-600">Manage product catalog and inventory</p>
        </div>
        <div className="p-4 border rounded-lg">
          <h3 className="font-semibold text-lg">Orders</h3>
          <p className="text-gray-600">Track customer orders and status</p>
        </div>
      </div>
    </div>
  );
}
