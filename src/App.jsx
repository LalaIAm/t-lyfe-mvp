import React from 'react'

function App() {
  return (
    <div className="min-h-screen bg-cloud-white">
      {/* Skip Link for Accessibility */}
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      {/* Main Application */}
      <main id="main-content" className="container-app section-spacing">
        {/* Header Section */}
        <header className="text-center content-spacing">
          <h1 className="text-brand responsive-heading text-gradient-mystical animate-fade-in">
            TarotLyfe
          </h1>
          <p className="text-accent text-body-large max-w-2xl mx-auto animate-slide-up">
            AI-powered personal growth through tarot and journaling
          </p>
        </header>

        {/* Welcome Section */}
        <section className="content-spacing animate-slide-up">
          <div className="card-mystical max-w-4xl mx-auto text-center">
            <h2 className="text-brand text-h2 mb-lg">
              Welcome to Your Journey of Self-Discovery
            </h2>
            <p className="text-body text-body-large mb-xl leading-loose">
              TarotLyfe combines the ancient wisdom of tarot with modern AI to guide you through 
              meaningful reflection and personal growth. Whether you're seeking clarity, exploring 
              your emotions, or simply looking to understand yourself better, we're here to support 
              your journey with warmth and wisdom.
            </p>
            
            {/* Feature Cards */}
            <div className="grid md:grid-cols-3 gap-lg mt-2xl">
              <div className="card-base hover-lift">
                <div className="text-gold-ochre text-2xl mb-md">🔮</div>
                <h3 className="text-brand text-h4 mb-sm">AI-Powered Readings</h3>
                <p className="text-body text-body-small text-muted">
                  Receive personalized tarot interpretations that speak to your unique situation and questions.
                </p>
              </div>
              
              <div className="card-base hover-lift">
                <div className="text-primary-lavender text-2xl mb-md">📝</div>
                <h3 className="text-brand text-h4 mb-sm">Guided Journaling</h3>
                <p className="text-body text-body-small text-muted">
                  Explore your thoughts and feelings with AI-generated prompts tailored to your readings.
                </p>
              </div>
              
              <div className="card-base hover-lift">
                <div className="text-rose-quartz text-2xl mb-md">📊</div>
                <h3 className="text-brand text-h4 mb-sm">Personal Insights</h3>
                <p className="text-body text-body-small text-muted">
                  Track your emotional patterns and growth over time with beautiful, meaningful analytics.
                </p>
              </div>
            </div>

            {/* Call to Action */}
            <div className="mt-2xl">
              <button className="btn-primary hover-glow animate-float">
                Begin Your Journey
              </button>
              <p className="text-body text-caption text-muted mt-md">
                Free to start • No credit card required
              </p>
            </div>
          </div>
        </section>

        {/* Design System Demo Section */}
        <section className="content-spacing animate-slide-up">
          <div className="card-base max-w-4xl mx-auto">
            <h2 className="text-brand text-h3 mb-lg text-center">
              Foundation Complete ✨
            </h2>
            <div className="grid md:grid-cols-2 gap-lg">
              <div>
                <h3 className="text-brand text-h4 mb-md">Design System Ready</h3>
                <ul className="space-y-sm text-body text-body-small">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Complete color palette with mystical-modern aesthetic
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Typography system (Cinzel, Marcellus, Inter)
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Spacing system with 4px base unit
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Elevation system with mystical shadows
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    WCAG 2.1 AA accessibility compliance
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="text-brand text-h4 mb-md">Development Ready</h3>
                <ul className="space-y-sm text-body text-body-small">
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    React 18+ with Vite build system
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Tailwind CSS with custom design tokens
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Atomic design component structure
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Development tooling and quality checks
                  </li>
                  <li className="flex items-center">
                    <span className="text-green-600 mr-sm">✓</span>
                    Responsive design and mobile support
                  </li>
                </ul>
              </div>
            </div>
            
            {/* Next Steps */}
            <div className="mt-lg p-lg gradient-mystical rounded-lg">
              <h4 className="text-brand text-h5 mb-sm">Phase 1 Complete - Ready for Phase 2</h4>
              <p className="text-body text-body-small text-muted">
                The foundation is now ready for implementing the core component library, 
                user authentication system, and dashboard features in the next phases.
              </p>
            </div>
          </div>
        </section>

        {/* Footer */}
        <footer className="text-center mt-2xl pt-xl border-t border-neutral-200">
          <p className="text-body text-caption text-muted">
            TarotLyfe • Empowering personal growth through AI-enhanced tarot and journaling
          </p>
          <p className="text-body text-caption text-muted mt-sm">
            Built with ❤️ for modern spiritual seekers
          </p>
        </footer>
      </main>
    </div>
  )
}

export default App
