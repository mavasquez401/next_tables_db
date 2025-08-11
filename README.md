# Next.js Tables - Data Management System

A modern, full-stack data management application built with Next.js 15, Prisma, PostgreSQL, and React Query. This project provides a comprehensive interface for managing customers, products, orders, employees, and dynamic collections.

## 🚀 Features

- **Data Tables**: Interactive tables for all entities with sorting and filtering
- **Add New Records**: Modal forms for creating new entries in each table
- **Real-time Updates**: Automatic data refresh after adding new records
- **Responsive Design**: Mobile-friendly interface with modern UI components
- **Type Safety**: Full TypeScript support throughout the application
- **Database Integration**: PostgreSQL database with Prisma ORM
- **API Routes**: RESTful API endpoints for all CRUD operations

## 🏗️ Project Structure

```
next-tables/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── api/               # API routes
│   │   │   ├── customers/     # Customer API endpoints
│   │   │   ├── products/      # Product API endpoints
│   │   │   ├── orders/        # Order API endpoints
│   │   │   ├── order-items/   # Order item API endpoints
│   │   │   ├── employees/     # Employee API endpoints
│   │   │   └── collections/   # Collection API endpoints
│   │   ├── customers/         # Customers page
│   │   ├── products/          # Products page
│   │   ├── orders/            # Orders page
│   │   ├── order-items/       # Order items page
│   │   ├── employees/         # Employees page
│   │   ├── collections/       # Collections page
│   │   ├── layout.tsx         # Root layout with navigation
│   │   ├── page.tsx           # Dashboard home page
│   │   └── providers.tsx      # React Query provider
│   ├── components/             # Reusable UI components
│   │   ├── DataTable.tsx      # Main data table component
│   │   ├── AddRecordButton.tsx # Button for adding new records
│   │   ├── CustomerForm.tsx   # Customer creation form
│   │   ├── ProductForm.tsx    # Product creation form
│   │   ├── EmployeeForm.tsx   # Employee creation form
│   │   └── CollectionForm.tsx # Collection creation form
│   └── lib/                   # Utility libraries
│       └── prisma.ts          # Prisma client configuration
├── prisma/                     # Database schema and migrations
│   ├── schema.prisma          # Database schema definition
│   └── migrations/            # Database migration files
├── public/                     # Static assets
├── package.json                # Dependencies and scripts
└── tsconfig.json              # TypeScript configuration
```

## 🗄️ Database Schema

The application uses a relational database with the following main entities:

### Core Entities

- **Customer**: Basic customer information (name, email, phone)
- **Product**: Product catalog (SKU, name, description, price, status)
- **Order**: Customer orders with status tracking
- **OrderItem**: Individual line items within orders
- **Employee**: Staff management (name, email, role, status)
- **Collection**: Dynamic collections for custom data structures

### Key Relationships

- Customers can have multiple orders
- Orders contain multiple order items
- Order items reference specific products
- Collections can have custom fields and records

## 🛠️ Technology Stack

- **Frontend**: Next.js 15, React 18, TypeScript
- **Styling**: Tailwind CSS
- **State Management**: React Query (TanStack Query)
- **Database**: PostgreSQL with Prisma ORM
- **Forms**: React Hook Form with Zod validation
- **Tables**: TanStack Table (React Table v8)
- **Development**: ESLint, Prettier

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- PostgreSQL database
- pnpm, npm, or yarn package manager

### Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd next-tables
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Set up environment variables**
   Create a `.env` file in the root directory:

   ```env
   DATABASE_URL="postgresql://username:password@localhost:5432/next_tables"
   ```

4. **Set up the database**

   ```bash
   # Run database migrations
   npx prisma migrate dev

   # Generate Prisma client
   npx prisma generate
   ```

5. **Start the development server**
   ```bash
   npm run dev
   ```

The application will be available at `http://localhost:3000`

## 📱 How to Use

### Navigation

The application features a top navigation bar with links to all major sections:

- **Dashboard**: Overview and quick access to all sections
- **Customers**: Manage customer information
- **Products**: Product catalog management
- **Orders**: Track customer orders
- **Order Items**: Manage order line items
- **Employees**: Staff management
- **Collections**: Dynamic data collections

### Adding New Records

Each table includes a green "Add New" button that opens a modal form:

1. **Click the "+ Add New [Entity]" button**
2. **Fill out the required fields** (marked with \*)
3. **Submit the form** - data is automatically saved
4. **Table refreshes** to show the new record

### Data Tables

All tables feature:

- **Sortable columns**: Click column headers to sort
- **Responsive design**: Works on all screen sizes
- **Real-time updates**: Data refreshes automatically
- **Clean formatting**: Prices, dates, and status fields are properly formatted

## 🔧 API Endpoints

The application provides RESTful API endpoints for all entities:

### Customers

- `GET /api/customers` - Retrieve all customers
- `POST /api/customers` - Create a new customer

### Products

- `GET /api/products` - Retrieve all products
- `POST /api/products` - Create a new product

### Orders

- `GET /api/orders` - Retrieve all orders with customer info
- `POST /api/orders` - Create a new order

### Order Items

- `GET /api/order-items` - Retrieve all order items with product info
- `POST /api/order-items` - Create a new order item

### Employees

- `GET /api/employees` - Retrieve all employees
- `POST /api/employees` - Create a new employee

### Collections

- `GET /api/collections` - Retrieve all collections with field/record counts
- `POST /api/collections` - Create a new collection

## 🎨 UI Components

### DataTable

A reusable table component built with TanStack Table that provides:

- Responsive design
- Sortable columns
- Custom cell renderers
- Consistent styling

### AddRecordButton

A modal button component that:

- Shows a green "Add New" button
- Opens a modal overlay
- Accepts any form component as children
- Handles open/close state

### Form Components

Each entity has a dedicated form component:

- **CustomerForm**: Name, email, phone fields
- **ProductForm**: SKU, name, description, price, status
- **EmployeeForm**: First/last name, email, role, status
- **CollectionForm**: Name and display label

## 🔄 Data Flow

1. **User clicks "Add New" button**
2. **Modal opens with form**
3. **User fills out form and submits**
4. **Form data sent to API endpoint**
5. **API creates record in database**
6. **React Query invalidates cache**
7. **Table automatically refreshes with new data**

## 🚀 Deployment

### Build for Production

```bash
npm run build
npm start
```

### Environment Setup

Ensure your production environment has:

- PostgreSQL database
- Proper `DATABASE_URL` environment variable
- Node.js 18+ runtime

## 🧪 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint

### Database Management

```bash
# View database in Prisma Studio
npx prisma studio

# Run migrations
npx prisma migrate dev

# Reset database
npx prisma migrate reset

# Generate Prisma client
npx prisma generate
```

## 🔍 Troubleshooting

### Common Issues

1. **Database Connection Errors**

   - Verify `DATABASE_URL` in `.env`
   - Ensure PostgreSQL is running
   - Check database permissions

2. **Build Errors**

   - Run `npm run build` to see detailed errors
   - Check TypeScript compilation
   - Verify all dependencies are installed

3. **API Errors**
   - Check browser console for error messages
   - Verify API routes are properly configured
   - Check database schema matches API expectations

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For questions or issues:

- Check the troubleshooting section above
- Review the API documentation
- Open an issue on GitHub

---

**Built with ❤️ using Next.js, Prisma, and modern web technologies**
