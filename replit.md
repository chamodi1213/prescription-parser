# Prescription Analysis Web Application

## Overview

This is a medical prescription analysis web application that allows users to upload prescription images and analyze them using AI models. The application provides medicine information, dosage validation, and confidence scores. Built with a modern stack including React, Express, TypeScript, and PostgreSQL, it follows Material Design principles adapted for healthcare applications with a focus on trust, accessibility, and clear visual feedback.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture

**Framework & Build System**
- **React 18** with TypeScript for type-safe component development
- **Vite** as the build tool and development server for fast HMR and optimized production builds
- **Wouter** for lightweight client-side routing instead of React Router
- **Single Page Application (SPA)** architecture with code-splitting capabilities

**UI Component System**
- **shadcn/ui** component library based on Radix UI primitives, providing accessible, unstyled components
- **Tailwind CSS** for utility-first styling with custom design system variables
- **Material Design** foundation with healthcare-specific modifications for medical trust and clarity
- Custom theming system supporting light/dark modes with HSL color values
- Responsive design with mobile-first approach (breakpoint at 768px)

**State Management & Data Fetching**
- **TanStack Query (React Query)** for server state management, caching, and API interactions
- Custom query client with disabled refetching by default (manual data refresh pattern)
- Form state managed with **React Hook Form** and **Zod** validation
- Local component state using React hooks

**Key Design Decisions**
- Healthcare-focused color palette: Medical blue for primary (trust), green for success (valid results), red for errors (validation failures)
- Typography: Inter for UI, Roboto Mono for technical/dosage data
- Maximum container width of 4xl for focused, single-column workflow
- Consistent spacing using Tailwind's 2-16 unit scale
- Custom elevation system with hover/active states for interactive elements

### Backend Architecture

**Server Framework**
- **Express.js** with TypeScript for the REST API server
- **ESM modules** throughout the codebase for modern JavaScript standards
- Custom error handling middleware with status code propagation
- Request logging middleware capturing method, path, status, duration, and response preview

**File Upload Handling**
- **Multer** middleware for multipart/form-data processing
- In-memory storage strategy for uploaded prescription images
- 10MB file size limit enforced at the middleware level
- File validation ensuring image MIME types

**API Design Pattern**
- RESTful endpoints with `/api` prefix
- Request/response validation using Zod schemas from shared types
- Multipart form data for image uploads combined with JSON metadata
- Mock analysis results with simulated processing delays (placeholder for ML integration)

**Development Environment**
- Vite middleware integration in development mode for seamless HMR
- Production build outputs to `dist/` with bundled server code via esbuild
- Environment-aware logging and error handling

### Data Storage

**Database Strategy**
- **PostgreSQL** as the primary database (configured via Neon serverless driver)
- **Drizzle ORM** for type-safe database queries and schema management
- Schema-first approach with migrations in `./migrations` directory

**Current Schema**
- `users` table with UUID primary keys, username/password authentication fields
- Prescription analysis results currently returned as ephemeral API responses (no persistence implemented yet)
- Session storage configured for `connect-pg-simple` (PostgreSQL session store)

**ORM Design Decisions**
- Drizzle chosen for lightweight, SQL-like query building with full TypeScript inference
- Schema defined in `shared/schema.ts` for type sharing between client and server
- Integration with Zod for runtime validation via `drizzle-zod`

### External Dependencies

**AI/ML Services**
- **Placeholder for ML Model Integration**: Two analysis models planned:
  - **LLM Model**: Language model for comprehensive prescription analysis and context understanding
  - **TroCR Model**: Optical character recognition specialized for handwritten medical prescriptions
- Currently returns mock data with confidence scores and validation results
- API designed to accept model selection flags (`llm` and `trocr` booleans)

**Third-Party UI Libraries**
- **Radix UI**: Comprehensive suite of accessible, unstyled React components (@radix-ui/* packages)
- **Lucide React**: Icon library for consistent iconography
- **cmdk**: Command palette component for potential keyboard-driven navigation
- **date-fns**: Date formatting and manipulation utilities
- **class-variance-authority**: Type-safe variant styling for components

**Development Tools**
- **Replit-specific plugins**: Cartographer for code mapping, runtime error modal, dev banner
- **TypeScript** with strict mode and path aliases for clean imports
- **PostCSS** with Tailwind and Autoprefixer for CSS processing

**Validation & Analysis**
- **RxNorm validation**: Planned integration for medication name validation (referenced in schema)
- **Dosage validation**: Custom logic to verify prescription dosages against medical standards
- Confidence scoring system combining LLM and OCR model outputs

**Infrastructure**
- Database provisioned via environment variable `DATABASE_URL`
- Session management using PostgreSQL-backed sessions
- Static file serving in production from `dist/public`