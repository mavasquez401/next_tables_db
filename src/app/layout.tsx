import Providers from './providers';
import './globals.css';

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="min-h-screen">
        <nav className="flex gap-2 p-4">
          {[
            { href: '/customers', label: 'Customers' },
            { href: '/products', label: 'Products' },
            { href: '/orders', label: 'Orders' },
            { href: '/order-items', label: 'Order Items' },
            { href: '/employees', label: 'Employees' },
            { href: '/collections', label: 'Collections' },
          ].map((l) => (
            <a
              key={l.href}
              href={l.href}
              className="bg-blue-600 text-white px-3 py-2 rounded-xl hover:bg-blue-700"
            >
              {l.label}
            </a>
          ))}
        </nav>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
