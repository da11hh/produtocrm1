# Gleice Semijoias - Sistema de Gestão de Estoque

## Overview

This is an inventory management system for Gleice Semijoias (jewelry products). The application provides comprehensive stock management with features for product tracking, supplier management, reseller management, category organization, barcode support, and print queue functionality for labels. Built as a single-page React application with a focus on inventory control and product organization.

## User Preferences

Preferred communication style: Simple, everyday language.

## Migration Status

**Successfully migrated from Lovable to Replit** (November 2, 2025)
- All dependencies installed successfully using npm
- Vite configuration updated for Replit environment:
  - Port 5000 with `strictPort: true` to prevent automatic port switching
  - `allowedHosts: true` configured for Replit proxy access
  - @assets alias added for attached assets
- Workflow configured with webview output on port 5000
- All features verified and working correctly

## System Architecture

### Frontend Architecture

**Framework & Build Tool**
- React 18 with TypeScript for type safety
- Vite as the build tool and development server
- Single-page application (SPA) architecture using React Router for navigation
- All routing handled client-side with a catch-all 404 page

**UI Component System**
- Shadcn/ui component library built on Radix UI primitives
- Tailwind CSS for styling with HSL color system
- Custom design tokens defined in CSS variables for consistent theming
- Responsive design with mobile breakpoint at 768px

**State Management**
- React Query (@tanstack/react-query) for server state and caching
- Local component state using React hooks (useState, useEffect)
- No global state management library - state managed locally where needed

**Component Structure**
- Feature-based organization: Products, Suppliers, Resellers, Categories, PrintQueue
- Shared UI components in `/components/ui`
- Layout components (Sidebar, Header) for consistent application shell
- Form and List components for each feature domain

**Data Flow**
- All data currently managed in-memory within the main Index page component
- Props drilling used to pass data and callbacks to child components
- No backend integration currently - data resets on page refresh
- Export/import functionality using XLSX library for Excel/CSV files

### Data Storage

**Current Implementation**
- Client-side only storage (no persistence)
- Data structures defined as TypeScript interfaces (Product, Supplier, Reseller, Category)
- Sample data initialized in component state

**Data Models**
- **Product**: image, barcode, reference, description, number, color, category, subcategory, price, stock, createdAt
- **Supplier**: nome, cpfCnpj, razaoSocial, inscricaoEstadual, referencia, endereco, cidade, uf, email, telefone, etc.
- **Reseller**: nome, cpf, telefone, email, tipo, nivel
- **Category**: nome, etiqueta, etiquetaCustomizada, produtosVinculados

**Future Considerations**
- System is designed to accept database integration (Drizzle ORM mentioned in codebase patterns)
- Data models ready for backend persistence layer
- Import/export functionality provides migration path

### Key Features

**Product Management**
- Product listing with filtering and search
- Multi-field filtering (barcode, reference, description, category, price, stock)
- Date range filtering for product creation dates
- Bulk selection and operations
- Image upload with base64 encoding
- Barcode generation and display
- Excel/CSV import and export

**Supplier Management**
- Supplier registration with detailed contact information
- Collapsible form sections (Endereço, Contato, Outros)
- Brazilian-specific fields (CPF/CNPJ, Razão Social, Inscrição Estadual)
- Address management with UF (state) selection
- Expandable table rows for detailed view
- Import/export functionality

**Reseller Management**
- Reseller tracking with tipo and nivel classification
- Similar collapsible form structure
- Contact management
- Import/export support

**Category Management**
- Product categorization
- Custom label support
- Product count tracking per category
- Import/export functionality

**Print Queue**
- Queue management for label printing
- Product details including price and quantity
- Installment (parcelas) support
- Ready for barcode label printing workflow

### External Dependencies

**Core Framework & Build**
- React 18.3.1 & React DOM
- Vite (build tool and dev server)
- TypeScript 5.x
- React Router (client-side routing)

**UI & Styling**
- Tailwind CSS with PostCSS
- Radix UI primitives (20+ component packages)
- class-variance-authority for component variants
- clsx & tailwind-merge for className utilities
- Lucide React (icon library)
- next-themes (theme management)

**Forms & Validation**
- react-hook-form for form management
- @hookform/resolvers for validation
- Zod (likely, based on resolver pattern)

**Data Management**
- @tanstack/react-query for async state
- XLSX (SheetJS) for Excel/CSV operations
- date-fns for date manipulation
- react-day-picker for date selection

**Additional UI Libraries**
- cmdk (command palette)
- embla-carousel-react (carousel)
- input-otp (OTP input)
- vaul (drawer component)
- sonner (toast notifications)

**Development Tools**
- ESLint with TypeScript support
- lovable-tagger (development mode component tagging)
- Vite React SWC plugin for fast refresh

**Hosting & Deployment**
- Lovable.dev platform integration
- Git-based deployment workflow