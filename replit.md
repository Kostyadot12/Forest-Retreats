# ProGlamp Сосны Website

## Overview

A booking website for ProGlamp Сосны - a glamping retreat in pine forest near Kirov, Russia. Located in Kirov Oblast, Murygin village. The site showcases 2 A-frame cabins with panoramic windows, sauna, BBQ area, and chill zone. Built as a single-page application with smooth scroll navigation and nature-inspired aesthetics.

## Business Details
- **Location**: Kировская обл., Юрьянский р-н, пгт. Мурыгино, Фестивальная ул.
- **Distance**: 20 minutes from Kirov
- **Cabins**: 2 (big and small A-frame)
- **Amenities**: Russian sauna, BBQ zone, Chill Zone bar, parking
- **Check-in**: 15:00 / Check-out: 12:00
- **Age restriction**: 21+

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React with TypeScript, using Vite as the build tool
- **Routing**: Wouter for lightweight client-side routing (single-page app with scroll sections)
- **State Management**: TanStack React Query for server state caching
- **UI Components**: shadcn/ui component library built on Radix UI primitives
- **Styling**: Tailwind CSS with custom CSS variables for theming
- **Animations**: Framer Motion for scroll-triggered animations and transitions
- **Forms**: React Hook Form with Zod validation

### Backend Architecture
- **Runtime**: Node.js with Express.js
- **Language**: TypeScript (ESM modules)
- **API Design**: RESTful JSON API under `/api` prefix
- **Development**: Vite middleware for HMR during development
- **Production**: Static file serving from built assets

### Data Storage
- **Database**: PostgreSQL via Drizzle ORM
- **Schema Location**: `shared/schema.ts` contains table definitions
- **Migrations**: Drizzle Kit for schema migrations (`drizzle-kit push`)
- **Pattern**: Repository pattern with `storage.ts` abstracting database operations

### Project Structure
```
├── client/           # React frontend
│   ├── src/
│   │   ├── components/   # UI and feature components
│   │   ├── pages/        # Route pages
│   │   ├── hooks/        # Custom React hooks
│   │   └── lib/          # Utilities and data
├── server/           # Express backend
│   ├── index.ts      # Server entry point
│   ├── routes.ts     # API route definitions
│   ├── storage.ts    # Database operations
│   └── db.ts         # Database connection
├── shared/           # Shared types and schema
│   └── schema.ts     # Drizzle schema definitions
```

### Build System
- **Development**: `tsx` for running TypeScript directly
- **Production Build**: esbuild bundles server, Vite builds client
- **Path Aliases**: `@/` for client src, `@shared/` for shared code

## External Dependencies

### Database
- **PostgreSQL**: Primary database, connection via `DATABASE_URL` environment variable
- **Drizzle ORM**: Type-safe SQL query builder and schema management

### UI Libraries
- **Radix UI**: Headless accessible component primitives (dialog, select, toast, etc.)
- **shadcn/ui**: Pre-styled component library using Radix + Tailwind
- **Lucide React**: Icon library

### Form & Validation
- **Zod**: Schema validation for forms and API requests
- **React Hook Form**: Form state management
- **drizzle-zod**: Generates Zod schemas from Drizzle tables

### Styling
- **Tailwind CSS**: Utility-first CSS framework
- **Google Fonts**: Playfair Display (headings) and Inter (body text)
- **class-variance-authority**: Component variant management

### Build Tools
- **Vite**: Frontend bundler with React plugin
- **esbuild**: Server bundling for production
- **tsx**: TypeScript execution for development