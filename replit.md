# Overview

This is a full-stack e-commerce application for **RMS | Roof Mount Systems** - a UK manufacturer of industrial non-penetrating roof mounting systems. The application features a React frontend with a modern component library (shadcn/ui), an Express.js backend API, and PostgreSQL database integration using Drizzle ORM. The system includes Stripe checkout with quantity selection (1-10 items), product catalog management, and trade/bulk enquiry capabilities.

## Brand Identity
- **Company Name**: RMS | Roof Mount Systems
- **Logo**: Official logo image (Generated_Image_November_25_2025_-_4_23AM_1764037873325.jpeg) used in header (75px) and footer (100px)
- **Footer**: "© 2025 RMS Engineering. Roof Mount Systems."
- **Tagline**: "Non-Penetrating Roof Mounting Systems for the UK Telecoms Industry"
- **Color Palette**: Navy (#003366), Slate Grey (#2C3E50), Safety Orange (#E67E22)
- **Fonts**: Oswald/Roboto (headings), Inter/Open Sans (body text)
- **Positioning**: UK industrial manufacturer, not retailer
- **Header**: White background with logo image, navy text navigation
- **Favicon**: RMS text on navy background with orange text

## Product SKUs
- **RMS-125**: 1.25m Non-Penetrating Roof Mount (Standard) - Square footprint 1200x1200mm, 4x blocks
- **RMS-250**: 2.5m Non-Penetrating Roof Mount (Heavy Duty) - Square footprint 1200x1200mm, 4x blocks  
- **RMS-MINI**: Compact Mini Roof Mount (Low Profile) - Rectangular compact footprint, 2x blocks

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **State Management**: Zustand for shopping cart state with persistence
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with Navy/Slate/Orange industrial color scheme and Oswald/Inter fonts

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Error Handling**: Centralized error middleware with structured error responses
- **Request Logging**: Custom middleware for API request/response logging
- **Development**: Hot reload via Vite integration in development mode

## Database Architecture
- **Database**: PostgreSQL with Neon serverless driver
- **ORM**: Drizzle ORM with schema-first approach
- **Schema**: Located in shared directory for type safety across frontend/backend
- **Tables**: Categories, products, cart items, and quote requests
- **Migrations**: Drizzle Kit for schema migrations and database management

## Data Models
- **Categories**: Product categorization with slugs and descriptions
- **Products**: Full product details including pricing, specifications, and inventory
- **Cart Items**: Session-based shopping cart with product references
- **Quote Requests**: Customer inquiry form submissions

## Authentication & Sessions
- **Session Management**: Session-based cart management using session IDs
- **No User Authentication**: Current implementation uses anonymous sessions for cart functionality

## File Structure
- **Monorepo**: Single repository with client, server, and shared code
- **Shared Schema**: Common TypeScript types and Zod schemas in `/shared`
- **Client**: React application in `/client` directory
- **Server**: Express API in `/server` directory
- **Assets**: Static assets in `/attached_assets`

# External Dependencies

## Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Environment**: Requires `DATABASE_URL` environment variable

## UI Component Libraries
- **Radix UI**: Headless UI components for accessibility and behavior
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library with customizable themes

## Development Tools
- **Vite**: Fast build tool with HMR for development
- **esbuild**: Fast JavaScript bundler for production builds
- **Replit Integration**: Development environment plugins for Replit platform

## Runtime Dependencies
- **React Query**: Server state management and caching
- **Zustand**: Client-side state management for cart
- **Wouter**: Lightweight routing library
- **Date-fns**: Date manipulation utilities
- **Class Variance Authority**: Utility for component variant management

## Development Dependencies
- **TypeScript**: Type safety across the entire stack
- **Tailwind CSS**: Utility-first CSS framework
- **PostCSS**: CSS processing with autoprefixer
- **Drizzle Kit**: Database schema management and migrations