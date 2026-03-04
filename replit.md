# Overview

This is a full-stack e-commerce/quoting website for **The Roof Mount Shop (RMS)** - a UK manufacturer of industrial non-penetrating roof mounting systems. The application features a React frontend with shadcn/ui components, an Express.js backend API, and in-memory storage. The business model is quote-based: customers submit "Request Technical Quote" forms for freight calculation and technical validation. A hidden /pay route enables invoice payment via Stripe after quotes are approved.

## Business Model
- **Primary Focus**: High-margin Non-Penetrating Roof Mount Kits (NPRM)
- **Support Inventory**: U-Bolts, Crossover Plates, Antenna Tubes (specialist spares, not prominently displayed)
- **Sales Flow**: No "Buy Now" buttons. All products lead to "Request Technical Quote" form for freight calculation and technical validation
- **Payment**: Hidden /pay route for manual invoice payment after quotes approved (Stripe checkout)
- **Compliance**: S355 Structural Grade Steel, Material Traceability, Galvanisation to BS EN ISO 1461 (no ISO 9001 mentions)

## Brand Identity
- **Company Name**: The Roof Mount Shop / RMS
- **Logo**: Circular badge logo (Generated_Image_November_25_2025_-_4_57AM_1764039725730.png) - oversized in header (120px, overlaps top bar) and footer (140px)
- **Footer**: "© 2025 The Roof Mount Shop. All rights reserved."
- **Tagline**: "Precision Engineered Roof Solutions for UK Telecom & Aviation"
- **Color Palette**: Navy (#003366), Slate Grey (#2C3E50), Safety Orange (#E67E22)
- **Fonts**: Oswald/Roboto (headings), Inter/Open Sans (body text)
- **Positioning**: UK industrial manufacturer, aviation-grade safety, selling certainty to riggers
- **Header**: White background with oversized logo, navy text navigation with dropdown menus
- **Favicon**: RMS text on navy background with orange text
- **Email**: sales@roofmount.co.uk
- **No VAT**: All VAT references removed from the site

## Product SKUs — Kits
- **RMS-MINI**: Compact Mini Roof Mount (Low Profile) - £590.00, Rectangular compact, 2x blocks, 95kg frame weight
- **RMS-125**: 1.25m Non-Penetrating Roof Mount (Standard) - £1,085.00, 1200x1200mm, 4x blocks, 123kg frame weight
- **RMS-250**: 2.5m Non-Penetrating Roof Mount (Heavy Duty) - £1,430.00, 1200x1200mm, 4x blocks, 174kg frame weight
- **RMS-HD**: 3.3m HD Non-Penetrating Roof Mount (Extra Heavy Duty) - Price on Application, 2000x2000mm, 114.3mm pole, 350kg frame weight

## Product SKUs — Specialist Spares (Compatible Hardware)
- **20UB005**: U-Bolt Kit 48.3mm — Kit with 4 nuts & 2 sets washers
- **20UB006**: U-Bolt Kit 60.3mm — Kit with 4 nuts & 2 sets washers
- **COP-S355**: Crossover Plate (Profile Plate) — S355 steel, 6mm/8mm thickness
- **TUBE-48**: Galvanised Antenna Tube — 48.3mm OD x 3.2mm wall

## Site Structure (Sitemap)
- `/` - Home (Hero: "Precision Engineered Roof Solutions for UK Telecom & Aviation")
- `/products` - Product catalog (kits only, no spares)
- `/product/:slug` - Kit detail pages (60/40 split, lightbox, What's in the Box, Quote button)
- `/solutions/starlink-roof-mounts` - Starlink satellite dish mounting solutions
- `/solutions/telecom-5g-small-cell` - 5G small cell and telecom antenna mounts
- `/solutions/ballasted-tripod-mounts` - Classic ballasted tripod mount guide
- `/solutions/defence-tactical` - Defence & tactical infrastructure (dark military theme, comms/surveillance/CCTV)
- `/technical/wind-loading-charts` - Wind loading reference tables and BS EN 1991 guidance
- `/technical/installation-guides` - Assembly instructions and safety documentation
- `/pay` - Hidden invoice payment route (not linked from navigation)
- `/order-success` - Payment confirmation page
- `/terms` - Terms & Conditions
- `/privacy` - Privacy Policy

# User Preferences

Preferred communication style: Simple, everyday language.

# System Architecture

## Frontend Architecture
- **Framework**: React 18 with TypeScript using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **UI Framework**: shadcn/ui components built on Radix UI primitives with Tailwind CSS
- **Data Fetching**: TanStack Query (React Query) for server state management
- **Styling**: Tailwind CSS with Navy/Slate/Orange industrial color scheme and Oswald/Inter fonts
- **Navigation**: Dropdown menus for Solutions and Technical sections (desktop hover, mobile sheet)
- **Quote Form**: QuoteRequestForm modal component (replaces cart/checkout)

## Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript with ES modules
- **API Design**: RESTful API with JSON responses
- **Storage**: In-memory (MemStorage) — products hardcoded, quotes stored in memory
- **Stripe**: Used only for /pay invoice payments (not direct product purchases)
- **Development**: Hot reload via Vite integration in development mode

## API Routes
- `GET /api/products` - Returns kit products (category=kit by default)
- `GET /api/products/spares` - Returns spare/hardware products
- `GET /api/products/:slug` - Single product by slug
- `POST /api/quote-request` - Submit technical quote request
- `POST /api/invoice-payment` - Create Stripe session for invoice payment
- `POST /api/stripe/webhook` - Stripe webhook for payment confirmation
- `GET /api/orders/summary` - Order details by Stripe session ID

## Data Models (shared/schema.ts)
- **Product**: id, slug, name, sku, description, priceGBP, imageUrl, specs, category (kit|spare), whatsInTheBox
- **QuoteRequest**: name, company, email, projectPostcode, productsOfInterest, quantity, technicalRequirements
- **Order**: stripeSessionId, items, totalGBP, customerEmail, status (for invoice payments)
- **InvoicePaymentRequest**: invoiceReference, amountGBP, email

## File Structure
- **Monorepo**: Single repository with client, server, and shared code
- **Shared Schema**: Common TypeScript types and Zod schemas in `/shared`
- **Client**: React application in `/client` directory
  - `client/src/pages/solutions/` - SEO solution pages (Starlink, 5G, Ballasted)
  - `client/src/pages/technical/` - Technical documentation pages (Wind Loading, Installation)
  - `client/src/components/quote-request-form.tsx` - Quote request modal form
- **Server**: Express API in `/server` directory
- **Assets**: Static assets in `/attached_assets`

# External Dependencies

## Payment Processing
- **Stripe**: Used for invoice payments only (hidden /pay route). Requires STRIPE_SECRET_KEY and STRIPE_WEBHOOK_SECRET

## UI Component Libraries
- **Radix UI**: Headless UI components for accessibility and behavior
- **Lucide React**: Icon library for consistent iconography
- **shadcn/ui**: Pre-built component library with customizable themes

## Development Tools
- **Vite**: Fast build tool with HMR for development
- **esbuild**: Fast JavaScript bundler for production builds

## Runtime Dependencies
- **React Query**: Server state management and caching
- **Wouter**: Lightweight routing library
- **react-hook-form**: Form state management with zodResolver
- **Class Variance Authority**: Utility for component variant management
