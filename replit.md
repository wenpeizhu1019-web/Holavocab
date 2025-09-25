# Spanish Vocabulary Learning Game

## Overview

This is an interactive Spanish vocabulary learning game built with React and TypeScript that teaches users Spanish words through visual and audio exercises. The application follows a Duolingo-inspired design approach, presenting Spanish words with audio pronunciation and challenging users to select the correct image from multiple choices. The game features a progressive difficulty system using CEFR levels (A1 through C2) and tracks user progress through colorful progress bars and scoring systems.

## User Preferences

Preferred communication style: Simple, everyday language.

## System Architecture

### Frontend Architecture
- **React SPA**: Built with React 18 and TypeScript for type safety and modern development patterns
- **Component-Based Design**: Modular UI components using shadcn/ui for consistent design system
- **State Management**: Custom React hooks for game state management (`useGameState`) with local state handling
- **Routing**: Wouter for lightweight client-side routing
- **Styling**: Tailwind CSS with custom design tokens following Duolingo's visual approach

### Design System
- **UI Framework**: shadcn/ui components with Radix UI primitives for accessibility
- **Color Palette**: Duolingo-inspired colors (greens for success, reds for errors, blues for progress)
- **Typography**: Google Fonts integration with rounded, friendly typefaces
- **Responsive Design**: Mobile-first approach with Tailwind's responsive utilities

### Game Logic Architecture
- **Progressive Learning System**: CEFR-based difficulty levels (A1 → A2 → B1 → B2 → C1 → C2)
- **Vocabulary Management**: Structured vocabulary data with categorization and level progression
- **Audio Integration**: Browser Speech Synthesis API for Spanish pronunciation
- **Feedback System**: Immediate visual and textual feedback for correct/incorrect answers
- **Progress Tracking**: Real-time progress bars and scoring with level-up notifications

### Development Architecture
- **Build System**: Vite for fast development and optimized production builds
- **Module Resolution**: Path aliases for clean imports (`@/`, `@shared/`, `@assets/`)
- **TypeScript Configuration**: Strict type checking with modern ES modules
- **Asset Management**: Static assets with Vite's asset handling for images

### Backend Architecture
- **Express Server**: Node.js/Express foundation ready for API routes
- **Database Ready**: Drizzle ORM configured for PostgreSQL with schema definitions
- **Session Management**: Infrastructure for user sessions and progress persistence
- **Modular Storage**: Abstracted storage interface supporting both memory and database backends

## External Dependencies

### UI and Styling
- **shadcn/ui**: Complete component library with Radix UI primitives for accessibility
- **Tailwind CSS**: Utility-first CSS framework with custom design tokens
- **Lucide React**: Icon library for consistent iconography
- **class-variance-authority**: Type-safe CSS class composition

### Data Management
- **TanStack Query**: Server state management for future API integration
- **React Hook Form**: Form handling with validation support
- **Zod**: Schema validation for type-safe data handling

### Database and ORM
- **Drizzle ORM**: Type-safe SQL toolkit with PostgreSQL support
- **Neon Database**: Serverless PostgreSQL for scalable data storage
- **Database Schema**: User management and progress tracking ready

### Development Tools
- **Vite**: Fast build tool with HMR and optimized bundling
- **TypeScript**: Static type checking and modern JavaScript features
- **PostCSS**: CSS processing with Tailwind integration
- **Replit Integration**: Development environment optimizations