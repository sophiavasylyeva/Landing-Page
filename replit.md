# FocusPass

## Overview

FocusPass is a landing page and waitlist application for a parental control mobile app. The app's concept is to help kids earn screen time by completing educational activities first. The project consists of a React frontend with a waitlist signup form and contact form, backed by an Express.js API server with PostgreSQL database storage.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack React Query for server state management
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for scroll animations and entry effects
- **Forms**: React Hook Form with Zod resolver for validation

### Backend Architecture
- **Framework**: Express.js (v5) with TypeScript
- **Database ORM**: Drizzle ORM with PostgreSQL
- **API Design**: RESTful endpoints defined in a shared routes module (`shared/routes.ts`)
- **Storage Pattern**: Repository pattern via `DatabaseStorage` class in `server/storage.ts`

### Shared Code
- **Schema**: Database schemas and Zod validation schemas live in `shared/schema.ts`
- **Routes**: API route definitions with input/output schemas in `shared/routes.ts`
- **Type Safety**: TypeScript path aliases (`@/` for client, `@shared/` for shared code)

### Build System
- **Development**: Vite dev server with HMR, proxied through Express
- **Production**: esbuild bundles the server, Vite builds the client to `dist/public`
- **Database Migrations**: Drizzle Kit for schema management (`npm run db:push`)

### Data Models
- **waitlist_entries**: Stores email signups with unique constraint on email
- **contact_messages**: Stores contact form submissions (name, email, message)

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connected via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe database queries and schema management

### UI Framework
- **Radix UI**: Headless UI primitives for accessible components
- **shadcn/ui**: Pre-built component library using Radix + Tailwind

### Key Libraries
- **TanStack React Query**: Data fetching and caching
- **Framer Motion**: Animation library
- **Zod**: Schema validation for forms and API
- **React Hook Form**: Form state management

### Fonts
- **Google Fonts**: DM Sans (body), Outfit (display headings)