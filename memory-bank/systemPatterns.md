# System Patterns

## System Architecture

TarotLyfe follows a modern web application architecture with a separate frontend and backend, plus a desktop application that shares core functionality.

```
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│  React Frontend │     │  Express.js API │     │  Electron App   │
│  (Web Client)   │◄────┤  (Backend)      │◄────┤  (Desktop)      │
│                 │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
        │                       │                       │
        │                       │                       │
        ▼                       ▼                       ▼
┌─────────────────┐     ┌─────────────────┐     ┌─────────────────┐
│                 │     │                 │     │                 │
│  Redux Store    │     │  PostgreSQL DB  │     │  SQLite (Local) │
│  (State Mgmt)   │     │  (Primary DB)   │     │  (Offline Data) │
│                 │     │                 │     │                 │
└─────────────────┘     └─────────────────┘     └─────────────────┘
```

## Key Technical Decisions

1. **JavaScript-Only Approach**: The project explicitly avoids TypeScript, using JavaScript throughout all components.

2. **Vite for Frontend Build**: Using Vite instead of Create React App for faster development and better performance.

3. **Redux Toolkit for State Management**: Centralized state management with Redux Toolkit for predictable data flow.

4. **Prisma ORM**: Using Prisma for type-safe database access and migrations.

5. **JWT Authentication**: Secure authentication using JSON Web Tokens.

6. **Electron for Desktop**: Cross-platform desktop application using Electron with offline capabilities.

7. **SQLite for Offline Storage**: Local SQLite database for offline data persistence in the desktop app.

8. **OpenAI GPT-4 Integration**: AI capabilities powered by OpenAI's GPT-4 for tarot interpretations and journaling prompts.

## Design Patterns

### Frontend Patterns

1. **Component-Based Architecture**: Modular React components following atomic design principles.

2. **Container/Presenter Pattern**: Separation of data fetching (containers) from presentation (presenters).

3. **Redux Slice Pattern**: Feature-based state management using Redux Toolkit slices.

4. **Responsive Design Pattern**: Mobile-first approach with Tailwind CSS for responsive layouts.

5. **Lazy Loading**: Component and route-based code splitting for performance optimization.

### Backend Patterns

1. **RESTful API Design**: Consistent API endpoints following REST principles.

2. **Repository Pattern**: Abstraction layer between database and business logic.

3. **Middleware Pattern**: Express.js middleware for authentication, logging, and error handling.

4. **Service Layer Pattern**: Business logic encapsulated in service modules.

5. **Event-Driven Architecture**: Using events for asynchronous operations like email notifications.

## Component Relationships

### Core User Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│             │     │             │     │             │     │             │
│  Dashboard  │────►│ Tarot Read  │────►│ Journaling  │────►│ Mood Track  │
│             │     │             │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
       ▲                   │                   │                   │
       │                   │                   │                   │
       └───────────────────┴───────────────────┴───────────────────┘
                                    │
                                    ▼
                           ┌─────────────────┐
                           │                 │
                           │  Analytics &    │
                           │  Insights       │
                           │                 │
                           └─────────────────┘
```

### Authentication Flow

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│             │     │             │     │             │     │             │
│  Register   │────►│  Verify     │────►│  Login      │────►│  Dashboard  │
│             │     │  Email      │     │             │     │             │
└─────────────┘     └─────────────┘     └─────────────┘     └─────────────┘
                                               ▲
                                               │
                                        ┌─────────────┐
                                        │             │
                                        │  OAuth      │
                                        │  (Google)   │
                                        │             │
                                        └─────────────┘
```

## Critical Implementation Paths

1. **Tarot Reading Engine**: Core functionality for card selection, interpretation, and AI-enhanced meaning generation.

2. **Journaling System**: Rich-text editor with auto-save, tagging, and AI-prompted reflection suggestions.

3. **User Authentication**: Secure login, registration, and session management across platforms.

4. **Subscription Management**: Tiered access with Stripe integration for payment processing.

5. **Offline Synchronization**: Data sync between web and desktop applications with conflict resolution.

6. **Mood Tracking Analytics**: Pattern recognition and visualization of emotional trends over time.

7. **AI Integration Layer**: Secure and efficient communication with OpenAI's GPT-4 API for various AI features.
