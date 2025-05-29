/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./.storybook/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Legacy Colors (maintained for backward compatibility)
        'primary-indigo': '#1E1E2F',
        'primary-lavender': '#BFAAE3',
        'gold-ochre': '#F5C77E',
        'moonstone-gray': '#2F2F3D',
        'rose-quartz': '#EAB7B7',
        'cloud-white': '#F8F8F8',
        
        // Enhanced Semantic Colors
        primary: {
          50: '#f4f3ff',
          100: '#ebe9fe',
          200: '#d9d6fe',
          300: '#bfaae3',
          400: '#a78bfa',
          500: '#8b5cf6',
          600: '#7c3aed',
          700: '#6d28d9',
          800: '#5b21b6',
          900: '#1E1E2F',
          950: '#1a1625'
        },
        secondary: {
          50: '#fdf2f8',
          100: '#fce7f3',
          200: '#fbcfe8',
          300: '#f9a8d4',
          400: '#f472b6',
          500: '#EAB7B7',
          600: '#db2777',
          700: '#be185d',
          800: '#9d174d',
          900: '#831843',
          950: '#500724'
        },
        accent: {
          50: '#fffbeb',
          100: '#fef3c7',
          200: '#fde68a',
          300: '#fcd34d',
          400: '#F5C77E',
          500: '#f59e0b',
          600: '#d97706',
          700: '#b45309',
          800: '#92400e',
          900: '#78350f',
          950: '#451a03'
        },
        neutral: {
          50: '#F8F8F8',
          100: '#f3f4f6',
          200: '#e5e7eb',
          300: '#d1d5db',
          400: '#9ca3af',
          500: '#6b7280',
          600: '#4b5563',
          700: '#374151',
          800: '#2F2F3D',
          900: '#1E1E2F',
          950: '#0f0f23'
        },
        
        // Phase 2: Semantic Color System
        surface: {
          primary: '#F8F8F8',
          secondary: '#FFFFFF',
          tertiary: '#2F2F3D',
          overlay: 'rgba(30, 30, 47, 0.8)',
          elevated: '#FFFFFF',
          sunken: '#F3F4F6',
          border: 'rgba(191, 170, 227, 0.2)',
          'border-strong': 'rgba(191, 170, 227, 0.4)'
        },
        content: {
          primary: '#1E1E2F',
          secondary: '#2F2F3D',
          tertiary: '#6B7280',
          accent: '#BFAAE3',
          inverse: '#F8F8F8',
          placeholder: '#9CA3AF',
          disabled: '#D1D5DB'
        },
        interactive: {
          primary: '#F5C77E',
          'primary-hover': '#F59E0B',
          'primary-active': '#D97706',
          secondary: '#BFAAE3',
          'secondary-hover': '#A78BFA',
          'secondary-active': '#8B5CF6',
          tertiary: '#EAB7B7',
          'tertiary-hover': '#F472B6',
          danger: '#EF4444',
          'danger-hover': '#DC2626',
          success: '#10B981',
          'success-hover': '#059669',
          warning: '#F59E0B',
          'warning-hover': '#D97706'
        },
        feedback: {
          error: '#EF4444',
          'error-bg': '#FEF2F2',
          'error-border': '#FECACA',
          success: '#10B981',
          'success-bg': '#ECFDF5',
          'success-border': '#BBF7D0',
          warning: '#F59E0B',
          'warning-bg': '#FFFBEB',
          'warning-border': '#FDE68A',
          info: '#3B82F6',
          'info-bg': '#EFF6FF',
          'info-border': '#DBEAFE'
        }
      },
      fontFamily: {
        'cinzel': ['Cinzel', 'serif'],
        'marcellus': ['Marcellus', 'serif'],
        'inter': ['Inter', 'sans-serif'],
        'sans': ['Inter', 'ui-sans-serif', 'system-ui'],
        'serif': ['Cinzel', 'ui-serif', 'Georgia'],
        'mono': ['ui-monospace', 'SFMono-Regular']
      },
      fontSize: {
        // Enhanced Typography with Fluid Scaling
        'h1': ['clamp(1.75rem, 4vw, 2.25rem)', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        'h2': ['clamp(1.5rem, 3.5vw, 1.875rem)', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        'h3': ['clamp(1.25rem, 3vw, 1.5rem)', { lineHeight: '1.3', letterSpacing: '-0.025em' }],
        'h4': ['clamp(1.125rem, 2.5vw, 1.25rem)', { lineHeight: '1.3', letterSpacing: '-0.025em' }],
        'h5': ['clamp(1rem, 2vw, 1.125rem)', { lineHeight: '1.4', letterSpacing: '-0.025em' }],
        'h6': ['clamp(0.875rem, 1.5vw, 1rem)', { lineHeight: '1.4', letterSpacing: '-0.025em' }],
        'body-large': ['clamp(1rem, 2.5vw, 1.125rem)', { lineHeight: '1.5' }],
        'body-base': ['clamp(0.875rem, 2vw, 1rem)', { lineHeight: '1.5' }],
        'body-small': ['clamp(0.75rem, 1.5vw, 0.875rem)', { lineHeight: '1.5' }],
        'caption': ['clamp(0.625rem, 1.25vw, 0.75rem)', { lineHeight: '1.5' }],
        'overline': ['clamp(0.625rem, 1.25vw, 0.75rem)', { lineHeight: '1.5', letterSpacing: '0.1em', textTransform: 'uppercase' }],
        
        // Static sizes for precise control
        'display-large': ['3rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-medium': ['2.5rem', { lineHeight: '1.1', letterSpacing: '-0.025em' }],
        'display-small': ['2rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }]
      },
      spacing: {
        'xs': '0.25rem',
        'sm': '0.5rem',
        'md': '1rem',
        'lg': '1.5rem',
        'xl': '2rem',
        '2xl': '3rem',
        '3xl': '4rem',
        '4xl': '6rem',
        '5xl': '8rem',
        
        // Fluid spacing for responsive design
        'container-xs': 'clamp(1rem, 5vw, 1.5rem)',
        'container-sm': 'clamp(1.5rem, 6vw, 2rem)',
        'container-md': 'clamp(2rem, 8vw, 3rem)',
        'container-lg': 'clamp(3rem, 10vw, 4rem)',
        'section': 'clamp(2rem, 8vw, 4rem)',
        'section-large': 'clamp(4rem, 12vw, 8rem)'
      },
      borderRadius: {
        'xs': '0.125rem',
        'sm': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
        'card': '0.75rem',
        'button': '0.375rem',
        'input': '0.375rem'
      },
      boxShadow: {
        'elevation-1': '0 1px 3px rgba(30, 30, 47, 0.1), 0 1px 2px rgba(30, 30, 47, 0.06)',
        'elevation-2': '0 4px 6px rgba(30, 30, 47, 0.07), 0 2px 4px rgba(30, 30, 47, 0.06)',
        'elevation-3': '0 10px 15px rgba(30, 30, 47, 0.1), 0 4px 6px rgba(30, 30, 47, 0.05)',
        'elevation-4': '0 20px 25px rgba(30, 30, 47, 0.1), 0 10px 10px rgba(30, 30, 47, 0.04)',
        'elevation-5': '0 25px 50px rgba(30, 30, 47, 0.25)',
        'inner-glow': 'inset 0 2px 4px rgba(191, 170, 227, 0.1)',
        'focus-ring': '0 0 0 3px rgba(191, 170, 227, 0.3)',
        'focus-ring-error': '0 0 0 3px rgba(239, 68, 68, 0.3)',
        'focus-ring-success': '0 0 0 3px rgba(16, 185, 129, 0.3)',
        'mystical': '0 8px 32px rgba(191, 170, 227, 0.15), 0 4px 16px rgba(245, 199, 126, 0.1)',
        'card-hover': '0 12px 24px rgba(30, 30, 47, 0.15), 0 6px 12px rgba(191, 170, 227, 0.1)'
      },
      backgroundImage: {
        'gradient-mystical': 'linear-gradient(135deg, rgba(191, 170, 227, 0.1) 0%, rgba(245, 199, 126, 0.1) 100%)',
        'gradient-warm': 'linear-gradient(135deg, rgba(245, 199, 126, 0.2) 0%, rgba(234, 183, 183, 0.2) 100%)',
        'gradient-ethereal': 'linear-gradient(135deg, rgba(191, 170, 227, 0.15) 0%, rgba(248, 248, 248, 0.1) 100%)',
        'gradient-depth': 'linear-gradient(180deg, rgba(30, 30, 47, 0.8) 0%, rgba(47, 47, 61, 0.6) 100%)',
        'gradient-surface': 'linear-gradient(135deg, rgba(248, 248, 248, 1) 0%, rgba(255, 255, 255, 1) 100%)',
        'gradient-interactive': 'linear-gradient(135deg, rgba(245, 199, 126, 1) 0%, rgba(249, 115, 22, 1) 100%)'
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'fade-in-up': 'fadeInUp 0.6s ease-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'slide-in-right': 'slideInRight 0.3s ease-out',
        'slide-in-left': 'slideInLeft 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite',
        'bounce-gentle': 'bounceGentle 1s ease-in-out infinite',
        'glow': 'glow 2s ease-in-out infinite alternate'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        fadeInUp: {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideInRight: {
          '0%': { transform: 'translateX(20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        slideInLeft: {
          '0%': { transform: 'translateX(-20px)', opacity: '0' },
          '100%': { transform: 'translateX(0)', opacity: '1' }
        },
        scaleIn: {
          '0%': { transform: 'scale(0.95)', opacity: '0' },
          '100%': { transform: 'scale(1)', opacity: '1' }
        },
        shimmer: {
          '0%': { transform: 'translateX(-100%)' },
          '100%': { transform: 'translateX(100%)' }
        },
        pulseSoft: {
          '0%, 100%': { opacity: '1' },
          '50%': { opacity: '0.8' }
        },
        float: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-6px)' }
        },
        bounceGentle: {
          '0%, 100%': { transform: 'translateY(0px)' },
          '50%': { transform: 'translateY(-4px)' }
        },
        glow: {
          '0%': { boxShadow: '0 0 5px rgba(191, 170, 227, 0.2)' },
          '100%': { boxShadow: '0 0 20px rgba(191, 170, 227, 0.4)' }
        }
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'ease-mystical': 'cubic-bezier(0.4, 0, 0.2, 1)',
        'ease-smooth': 'cubic-bezier(0.25, 0.1, 0.25, 1)',
        'ease-spring': 'cubic-bezier(0.175, 0.885, 0.32, 1.275)'
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px',
        '2xl': '24px'
      },
      zIndex: {
        'dropdown': '1000',
        'sticky': '1020',
        'fixed': '1030',
        'modal-backdrop': '1040',
        'modal': '1050',
        'popover': '1060',
        'tooltip': '1070',
        'toast': '1080'
      }
    }
  },
  plugins: []
}
