# Next.js Tables - Data Management System

A modern, full-stack data management application built with Next.js 15, Prisma, PostgreSQL, and React Query. This project provides a comprehensive interface for managing customers, products, orders, employees, and dynamic collections with advanced search, filtering, and column management capabilities.

## 🚀 Features

- **Data Tables**: Interactive tables for all entities with advanced sorting, filtering, and column visibility controls
- **Add New Records**: Modal forms for creating new entries in each table
- **Real-time Updates**: Automatic data refresh after adding new records
- **Advanced Search & Filtering**: Global search, column-specific filters, and smart data discovery
- **Column Management**: Show/hide columns dynamically for better data focus
- **Master Table View**: Unified view of all data across all collections
- **Dynamic Table Creation**: Create custom tables with custom fields on the fly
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
│   │   │   ├── collections/   # Collection API endpoints
│   │   │   └── fields/        # Field API endpoints
│   │   ├── customers/         # Customers page
│   │   ├── products/          # Products page
│   │   ├── orders/            # Orders page
│   │   ├── order-items/       # Order items page
│   │   ├── employees/         # Employees page
│   │   ├── collections/       # Collections page
│   │   ├── master-table/      # Master Table page
│   │   ├── layout.tsx         # Root layout with navigation
│   │   ├── page.tsx           # Dashboard home page
│   │   └── providers.tsx      # React Query provider
│   ├── components/             # Reusable UI components
│   │   ├── DataTable.tsx      # Enhanced data table with search/filter/columns
│   │   ├── MasterTable.tsx    # Unified view of all collections
│   │   ├── AddRecordButton.tsx # Button for adding new records
│   │   ├── CustomerForm.tsx   # Customer creation form
│   │   ├── ProductForm.tsx    # Product creation form
│   │   ├── EmployeeForm.tsx   # Employee creation form
│   │   ├── CollectionForm.tsx # Collection creation form
│   │   ├── CreateTableForm.tsx # Dynamic table creation form
│   │   └── Navigation.tsx     # Navigation component with Create Table button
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
- **Tables**: TanStack Table (React Table v8) with advanced features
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
- **Master Table**: Unified view of all data across collections

### Adding New Records

Each table includes a green "Add New" button that opens a modal form:

1. **Click the "+ Add New [Entity]" button**
2. **Fill out the required fields** (marked with \*)
3. **Submit the form** - data is automatically saved
4. **Table refreshes** to show the new record

### Creating Custom Tables

Use the "Create New Table" button in the top navigation:

1. **Click "Create New Table"** (green button in top navigation)
2. **Define table structure** with name and display label
3. **Add custom fields** with types and constraints
4. **Configure field properties** (required, unique)
5. **Submit to create** your new dynamic table

### Advanced Table Features

#### Search & Filtering

- **Global Search**: Search across all columns with a single input
- **Column Filters**: Individual search boxes for each column
- **Real-time Results**: See filtered record counts update as you type
- **Smart Filtering**: Automatic filtering based on your search terms

#### Column Management

- **Column Visibility**: Show/hide columns using the "Columns" dropdown
- **Quick Actions**: "Show All" or "Hide All" columns with one click
- **Persistent State**: Your column preferences are remembered
- **Responsive Design**: Better mobile experience by hiding less important columns

#### Sorting & Navigation

- **Clickable Headers**: Click column headers to sort (↑↓↕ indicators)
- **Multi-column Sorting**: Sort by multiple columns
- **Visual Feedback**: Hover effects and sort direction indicators

### Data Tables

All tables feature:

- **Advanced search capabilities** across all data
- **Column-specific filtering** for targeted data discovery
- **Dynamic column visibility** for better data focus
- **Sortable columns** with visual indicators
- **Responsive design** that works on all screen sizes
- **Real-time updates** with automatic data refresh
- **Clean formatting** for prices, dates, and status fields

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

### Fields

- `GET /api/fields` - Retrieve all fields with collection information
- `POST /api/fields` - Create a new field for a collection

## 🎨 UI Components

### DataTable

An enhanced table component built with TanStack Table that provides:

- **Advanced search and filtering** across all columns
- **Column visibility controls** with show/hide functionality
- **Responsive design** for all screen sizes
- **Sortable columns** with visual indicators
- **Custom cell renderers** for specialized data display
- **Real-time filtering** with record count updates

### MasterTable

A unified data view component that:

- **Displays all collections** in one comprehensive table
- **Cross-collection search** and filtering capabilities
- **Collection badges** to identify data sources
- **Statistics dashboard** showing data metrics
- **Smart data aggregation** from multiple sources

### AddRecordButton

A modal button component that:

- **Shows a green "Add New" button** for each entity type
- **Opens a modal overlay** with the appropriate form
- **Accepts any form component** as children
- **Handles open/close state** with proper cleanup

### Form Components

Each entity has a dedicated form component:

- **CustomerForm**: Name, email, phone fields
- **ProductForm**: SKU, name, description, price, status
- **EmployeeForm**: First/last name, email, role, status
- **CollectionForm**: Name and display label
- **CreateTableForm**: Dynamic table creation with custom fields

### Dynamic Field Types

When creating custom tables, you can define fields with these types:

- **STRING**: Text fields (e.g., names, descriptions, titles)
- **NUMBER**: Numeric fields (e.g., quantities, scores, measurements)
- **BOOLEAN**: Yes/No fields (e.g., active status, flags)
- **DATE**: Date fields (e.g., creation dates, due dates)
- **CURRENCY**: Monetary fields (e.g., prices, costs, budgets)

## 🔄 Data Flow

1. **User interacts** with search, filters, or column controls
2. **Data updates** in real-time based on user input
3. **Tables refresh** automatically to show filtered results
4. **Column visibility** changes are applied immediately
5. **State persists** across user interactions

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

4. **Search/Filter Issues**

   - Ensure data is properly loaded
   - Check column definitions in table components
   - Verify React Query cache is working correctly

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
