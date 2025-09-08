# InternMatch - AI-Powered Internship Platform

## Overview

InternMatch is a full-stack web application that helps students find personalized internship opportunities through AI-powered matching and career guidance. The platform combines modern web technologies with machine learning to provide intelligent recommendations, real-time chat assistance, and comprehensive application tracking.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **Framework**: React 18 with TypeScript for type safety and modern development
- **Routing**: Wouter for lightweight client-side routing
- **State Management**: TanStack Query for server state management and caching
- **UI Components**: Radix UI primitives with shadcn/ui component library for consistent design
- **Styling**: Tailwind CSS with CSS variables for theming and responsive design
- **Internationalization**: React i18next for multi-language support (English and Hindi)
- **Build Tool**: Vite for fast development and optimized production builds

### Backend Architecture
- **Runtime**: Node.js with Express.js framework
- **Language**: TypeScript for full-stack type safety
- **Database ORM**: Drizzle ORM with PostgreSQL dialect
- **Authentication**: JWT-based authentication with bcryptjs for password hashing
- **API Design**: RESTful API endpoints with Express middleware for logging and error handling

### Database Design
- **Primary Database**: PostgreSQL with Neon serverless connection pooling
- **Schema Management**: Drizzle Kit for migrations and schema evolution
- **Core Tables**: 
  - Users (profile, authentication, preferences)
  - Internships (opportunities, requirements, metadata)
  - Saved/Applied internships (user interactions)
  - Chat messages (AI conversation history)
  - Notifications (system alerts)

### AI and Machine Learning
- **Recommendation Engine**: Custom TF-IDF based matching algorithm for personalized internship suggestions
- **Chat System**: OpenAI GPT-5 integration for career guidance and Q&A
- **Profile Analysis**: AI-powered profile evaluation for improvement recommendations
- **Content Processing**: CSV/JSON data processing for bulk internship imports

### Authentication and Security
- **Authentication Flow**: JWT tokens stored in localStorage with automatic refresh
- **Password Security**: bcryptjs hashing with salt rounds
- **API Protection**: Middleware-based route protection for authenticated endpoints
- **CORS Handling**: Configured for secure cross-origin requests

### Data Processing and Storage
- **File Processing**: CSV processor service for bulk internship data imports
- **Storage Abstraction**: Interface-based storage layer for database operations
- **Data Validation**: Zod schemas for runtime type validation and form handling
- **Caching Strategy**: TanStack Query for intelligent client-side caching

## External Dependencies

### Database Services
- **Neon Database**: Serverless PostgreSQL hosting with connection pooling
- **Drizzle ORM**: Type-safe database operations and migrations

### AI and ML Services
- **OpenAI API**: GPT-5 integration for chat functionality and profile analysis
- **Custom ML Engine**: TF-IDF recommendation algorithm for internship matching

### UI and Styling
- **Radix UI**: Headless component primitives for accessibility
- **shadcn/ui**: Pre-built component library with Tailwind CSS
- **Lucide React**: Icon library for consistent visual elements
- **Google Fonts**: Inter font family for typography

### Development and Build Tools
- **Vite**: Frontend build tool with React plugin
- **TypeScript**: Static type checking across the entire stack
- **ESBuild**: Fast JavaScript bundling for production
- **PostCSS**: CSS processing with Tailwind and Autoprefixer

### Third-Party Libraries
- **React Hook Form**: Form handling with Zod resolver integration
- **TanStack Query**: Server state management and data fetching
- **React i18next**: Internationalization framework
- **Wouter**: Lightweight routing solution
- **Class Variance Authority**: Type-safe CSS class composition