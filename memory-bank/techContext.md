# Tech Context

## Technologies Used

### Frontend
- **React**: JavaScript library for building user interfaces
- **Vite**: Build tool and development server
- **Redux Toolkit**: State management library
- **React Router**: Routing library for React
- **Tailwind CSS**: Utility-first CSS framework
- **Framer Motion**: Animation library for React
- **React Hook Form**: Form management library

### Backend
- **Node.js**: JavaScript runtime
- **Express.js**: Web application framework
- **Prisma**: ORM for database access
- **PostgreSQL**: Primary database
- **Redis**: In-memory data store for caching and session management
- **JWT**: Authentication mechanism

### Desktop Application
- **Electron**: Framework for building cross-platform desktop apps
- **SQLite**: Local database for offline functionality

### Testing
- **Jest**: JavaScript testing framework
- **React Testing Library**: Testing utilities for React
- **Cypress**: End-to-end testing framework

### Infrastructure
- **AWS S3**: Storage for user-generated content
- **Stripe**: Payment processing

### AI Integration
- **OpenAI GPT-4**: AI model for tarot interpretations and journaling prompts

## Development Setup

### Prerequisites
- Node.js (v16+)
- npm or yarn
- PostgreSQL
- Redis
- AWS account (for S3)
- Stripe account (for payments)
- OpenAI API key

### Local Development Environment
1. Clone the repository
2. Install dependencies with `npm install` or `yarn`
3. Set up environment variables
4. Start the development server with `npm run dev` or `yarn dev`
5. Access the application at `http://localhost:3000`

### Environment Variables
- `DATABASE_URL`: PostgreSQL connection string
- `REDIS_URL`: Redis connection string
- `JWT_SECRET`: Secret for JWT signing
- `AWS_ACCESS_KEY_ID`: AWS access key
- `AWS_SECRET_ACCESS_KEY`: AWS secret key
- `STRIPE_SECRET_KEY`: Stripe API key
- `OPENAI_API_KEY`: OpenAI API key

## Technical Constraints

### Performance Requirements
- Initial page load under 3 seconds
- API response times under 500ms
- Smooth animations (60fps)
- Efficient data synchronization between web and desktop

### Security Requirements
- Secure authentication with JWT
- HTTPS for all communications
- Data encryption at rest
- Rate limiting for API endpoints
- Input validation and sanitization
- Protection against common web vulnerabilities (XSS, CSRF, etc.)

### Scalability Considerations
- Horizontal scaling for API servers
- Database connection pooling
- Caching strategy for frequently accessed data
- Efficient database queries and indexing
- Optimized asset delivery (CDN)

### Accessibility Requirements
- WCAG 2.1 AA compliance
- Keyboard navigation
- Screen reader compatibility
- Color contrast compliance
- Responsive design for all screen sizes

## Dependencies

### Frontend Dependencies
```json
{
  "dependencies": {
    "react": "^18.2.0",
    "react-dom": "^18.2.0",
    "react-router-dom": "^6.8.0",
    "@reduxjs/toolkit": "^1.9.2",
    "react-redux": "^8.0.5",
    "tailwindcss": "^3.2.4",
    "framer-motion": "^9.0.1",
    "react-hook-form": "^7.43.0",
    "axios": "^1.3.2"
  }
}
```

### Backend Dependencies
```json
{
  "dependencies": {
    "express": "^4.18.2",
    "prisma": "^4.9.0",
    "@prisma/client": "^4.9.0",
    "jsonwebtoken": "^9.0.0",
    "bcrypt": "^5.1.0",
    "redis": "^4.6.4",
    "aws-sdk": "^2.1310.0",
    "stripe": "^11.10.0",
    "openai": "^3.1.0"
  }
}
```

### Desktop Dependencies
```json
{
  "dependencies": {
    "electron": "^23.0.0",
    "electron-builder": "^23.6.0",
    "sqlite3": "^5.1.4",
    "electron-store": "^8.1.0"
  }
}
```

## Tool Usage Patterns

### Version Control
- Git for version control
- Feature branch workflow
- Pull request reviews
- Semantic versioning

### CI/CD
- Automated testing on pull requests
- Continuous integration with GitHub Actions
- Automated deployment to staging and production

### Code Quality
- ESLint for JavaScript linting
- Prettier for code formatting
- Husky for pre-commit hooks
- Jest for unit and integration testing
- Cypress for end-to-end testing

### Documentation
- JSDoc for code documentation
- README files for project documentation
- API documentation with Swagger/OpenAPI
- User documentation with Markdown

### Monitoring and Logging
- Error tracking with Sentry
- Application performance monitoring
- Structured logging
- User analytics tracking
