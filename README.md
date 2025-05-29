# TarotLyfe MVP

An AI-powered personal growth platform that combines tarot card readings with reflective journaling to serve modern spiritual seekers and mindfulness practitioners.

## 🌟 Overview

TarotLyfe offers a seamless user experience starting with personalized tarot readings that naturally lead into journaling, enhanced by AI-generated prompts tied to the readings. The platform supports both web and desktop applications with offline capabilities.

## ✨ Key Features

- **Personalized Tarot Readings**: AI-powered interpretations with 1-card and 3-card spreads
- **Journaling Integration**: Rich-text editor with AI-generated reflection prompts
- **Dashboard Analytics**: Mood tracking, reading history, and personal insights
- **Subscription Model**: Free tier with premium features (emotional color palettes, advanced spreads)
- **Cross-Platform**: Responsive web app and Electron desktop application

## 🎨 Design Philosophy

TarotLyfe embraces a **mystical-modern aesthetic** that blends ancient symbolism with clean, contemporary design:

- **Contemplative Spacing**: Spacious layouts encouraging pause and reflection
- **Emotional Color Usage**: Warm tones for actions, cool tones for contemplation
- **Accessibility-First**: WCAG 2.1 AA compliance throughout
- **Brand Voice**: Warm, wise, and non-judgmental personality

## 🛠 Tech Stack

### Frontend
- **Framework**: React 18+ with functional components and hooks
- **Build Tool**: Vite for fast development and optimized builds
- **Styling**: Tailwind CSS with custom design tokens
- **State Management**: Redux Toolkit
- **Routing**: React Router
- **Forms**: React Hook Form
- **Animation**: Framer Motion

### Backend (Future Milestones)
- **Runtime**: Node.js with Express.js
- **Database**: PostgreSQL with Prisma ORM
- **Caching**: Redis
- **Authentication**: JWT with refresh tokens
- **Storage**: AWS S3
- **AI Processing**: OpenAI GPT-4

### Desktop App (Future Milestones)
- **Framework**: Electron
- **Local Database**: SQLite
- **Offline Sync**: Custom synchronization system

### Development Tools
- **Testing**: Jest, React Testing Library, Cypress
- **Documentation**: Storybook
- **Code Quality**: ESLint, Prettier, Husky
- **Accessibility**: eslint-plugin-jsx-a11y, Storybook a11y addon

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd tarotlyfe-mvp
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to `http://localhost:5173`

### Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm run preview` - Preview production build locally
- `npm run lint` - Run ESLint
- `npm run lint:fix` - Fix ESLint issues automatically
- `npm run test` - Run Jest tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run storybook` - Start Storybook documentation
- `npm run format` - Format code with Prettier

## 📁 Project Structure

```
tarot-mvp/
├── src/
│   ├── components/          # React components (atomic design)
│   │   ├── atoms/          # Basic building blocks
│   │   ├── molecules/      # Component combinations
│   │   └── organisms/      # Complex UI sections
│   ├── pages/              # Route components
│   ├── hooks/              # Custom React hooks
│   ├── store/              # Redux store and slices
│   ├── utils/              # Utility functions
│   ├── constants/          # App constants
│   ├── styles/             # Global styles and design tokens
│   └── assets/             # Images, fonts, icons
├── public/                 # Static assets
├── docs/                   # Documentation
├── tests/                  # Test files
├── .storybook/            # Storybook configuration
├── memory-bank/           # Project documentation and planning
└── web-design-bank/       # Design system specifications
```

## 🎨 Design System

TarotLyfe uses a comprehensive design system with:

### Color Palette
- **Primary**: Indigo (#1E1E2F), Lavender (#BFAAE3), Gold Ochre (#F5C77E)
- **Secondary**: Moonstone Gray (#2F2F3D), Rose Quartz (#EAB7B7), Cloud White (#F8F8F8)

### Typography
- **Branding**: Cinzel (serif) for headers and titles
- **Accent**: Marcellus (serif) for special text
- **UI/Body**: Inter (sans-serif) for interface and content

### Spacing System
- Base unit: 4px
- Scale: xs(4px), sm(8px), md(16px), lg(24px), xl(32px), 2xl(48px)

## ♿ Accessibility

TarotLyfe is built with accessibility as a core requirement:

- **WCAG 2.1 AA Compliance**: All components meet accessibility standards
- **Keyboard Navigation**: Full keyboard support throughout the application
- **Screen Reader Support**: Proper ARIA labels and semantic HTML
- **Focus Management**: Visible focus indicators and logical tab order
- **High Contrast**: Support for high contrast mode and sufficient color ratios

## 🧪 Testing Strategy

- **Unit Tests**: Jest for business logic and utility functions
- **Component Tests**: React Testing Library for component behavior
- **Accessibility Tests**: Integrated into component tests
- **Visual Tests**: Storybook for visual regression testing
- **E2E Tests**: Cypress for critical user flows (future milestones)

## 📖 Documentation

- **Component Library**: Available via Storybook at `http://localhost:6006`
- **Design System**: See `web-design-bank/` directory
- **Project Planning**: See `memory-bank/` directory
- **API Documentation**: Coming in future milestones

## 🔄 Development Workflow

1. **Feature Development**: Create feature branch from main
2. **Code Quality**: Pre-commit hooks run linting and formatting
3. **Testing**: Write tests for new components and features
4. **Documentation**: Update Storybook stories for new components
5. **Review**: Submit pull request with comprehensive description
6. **Deployment**: Automated deployment pipeline (future milestone)

## 🌱 Roadmap

### Milestone 1: Foundation Setup ✅ (Current)
- Project infrastructure and build system
- Complete design system implementation
- Core component library with accessibility
- Development tooling and documentation

### Milestone 2: Authentication & Dashboard
- User registration, login, and session management
- Personalized dashboard with tarot readings
- Journaling integration with AI prompts
- Subscription upgrade prompts

### Milestone 3: Subscription Management
- Stripe payment processing
- Feature gating and tier management
- Account settings and user preferences

### Milestone 4: Admin Dashboard
- Admin authentication and role management
- User and content management interfaces
- Analytics and system monitoring

### Milestone 5: Analytics & Insights
- Mood tracking and emotional trends
- Pattern recognition and personal insights
- Data visualization and export features

### Milestone 6: Deployment & Launch
- Production deployment pipeline
- Performance optimization
- Launch readiness and monitoring

### Milestone 7: Maintenance & Support
- Ongoing maintenance dashboard
- Error logging and notification systems
- User support and feedback integration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Design inspiration from modern spiritual and wellness applications
- Accessibility guidelines from WCAG 2.1 and inclusive design principles
- Component architecture inspired by atomic design methodology
- Brand development focused on authentic spiritual guidance and personal growth

---

**TarotLyfe** - Empowering personal growth through AI-enhanced tarot and journaling 🌟
