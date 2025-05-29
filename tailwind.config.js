/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,jsx,ts,tsx}",
    "./.storybook/**/*.{js,jsx,ts,tsx}"
  ],
  theme: {
    extend: {
      colors: {
        // Primary Colors
        'primary-indigo': '#1E1E2F',
        'primary-lavender': '#BFAAE3',
        'gold-ochre': '#F5C77E',
        
        // Secondary Colors
        'moonstone-gray': '#2F2F3D',
        'rose-quartz': '#EAB7B7',
        'cloud-white': '#F8F8F8',
        
        // Semantic Colors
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
        'h1': ['2.25rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        'h2': ['1.875rem', { lineHeight: '1.2', letterSpacing: '-0.025em' }],
        'h3': ['1.5rem', { lineHeight: '1.3', letterSpacing: '-0.025em' }],
        'h4': ['1.25rem', { lineHeight: '1.3', letterSpacing: '-0.025em' }],
        'h5': ['1.125rem', { lineHeight: '1.4', letterSpacing: '-0.025em' }],
        'h6': ['1rem', { lineHeight: '1.4', letterSpacing: '-0.025em' }],
        'body-large': ['1.125rem', { lineHeight: '1.5' }],
        'body-base': ['1rem', { lineHeight: '1.5' }],
        'body-small': ['0.875rem', { lineHeight: '1.5' }],
        'caption': ['0.75rem', { lineHeight: '1.5' }],
        'overline': ['0.75rem', { lineHeight: '1.5', letterSpacing: '0.1em', textTransform: 'uppercase' }]
      },
      spacing: {
        'xs': '0.25rem',    // 4px
        'sm': '0.5rem',     // 8px
        'md': '1rem',       // 16px
        'lg': '1.5rem',     // 24px
        'xl': '2rem',       // 32px
        '2xl': '3rem',      // 48px
        '3xl': '4rem',      // 64px
        '4xl': '6rem',      // 96px
        '5xl': '8rem',      // 128px
      },
      borderRadius: {
        'xs': '0.125rem',   // 2px
        'sm': '0.25rem',    // 4px
        'md': '0.375rem',   // 6px
        'lg': '0.5rem',     // 8px
        'xl': '0.75rem',    // 12px
        '2xl': '1rem',      // 16px
        '3xl': '1.5rem',    // 24px
      },
      boxShadow: {
        'elevation-1': '0 1px 3px rgba(30, 30, 47, 0.1), 0 1px 2px rgba(30, 30, 47, 0.06)',
        'elevation-2': '0 4px 6px rgba(30, 30, 47, 0.07), 0 2px 4px rgba(30, 30, 47, 0.06)',
        'elevation-3': '0 10px 15px rgba(30, 30, 47, 0.1), 0 4px 6px rgba(30, 30, 47, 0.05)',
        'elevation-4': '0 20px 25px rgba(30, 30, 47, 0.1), 0 10px 10px rgba(30, 30, 47, 0.04)',
        'elevation-5': '0 25px 50px rgba(30, 30, 47, 0.25)',
        'inner-glow': 'inset 0 2px 4px rgba(191, 170, 227, 0.1)',
        'focus-ring': '0 0 0 3px rgba(191, 170, 227, 0.3)',
        'mystical': '0 8px 32px rgba(191, 170, 227, 0.15), 0 4px 16px rgba(245, 199, 126, 0.1)'
      },
      backgroundImage: {
        'gradient-mystical': 'linear-gradient(135deg, rgba(191, 170, 227, 0.1) 0%, rgba(245, 199, 126, 0.1) 100%)',
        'gradient-warm': 'linear-gradient(135deg, rgba(245, 199, 126, 0.2) 0%, rgba(234, 183, 183, 0.2) 100%)',
        'gradient-ethereal': 'linear-gradient(135deg, rgba(191, 170, 227, 0.15) 0%, rgba(248, 248, 248, 0.1) 100%)',
        'gradient-depth': 'linear-gradient(180deg, rgba(30, 30, 47, 0.8) 0%, rgba(47, 47, 61, 0.6) 100%)'
      },
      animation: {
        'fade-in': 'fadeIn 0.3s ease-in-out',
        'slide-up': 'slideUp 0.3s ease-out',
        'slide-down': 'slideDown 0.3s ease-out',
        'scale-in': 'scaleIn 0.2s ease-out',
        'shimmer': 'shimmer 2s linear infinite',
        'pulse-soft': 'pulseSoft 2s cubic-bezier(0.4, 0, 0.6, 1) infinite',
        'float': 'float 3s ease-in-out infinite'
      },
      keyframes: {
        fadeIn: {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' }
        },
        slideUp: {
          '0%': { transform: 'translateY(10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
        },
        slideDown: {
          '0%': { transform: 'translateY(-10px)', opacity: '0' },
          '100%': { transform: 'translateY(0)', opacity: '1' }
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
        }
      },
      transitionTimingFunction: {
        'bounce-soft': 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
        'ease-mystical': 'cubic-bezier(0.4, 0, 0.2, 1)'
      },
      backdropBlur: {
        'xs': '2px',
        'sm': '4px',
        'md': '8px',
        'lg': '12px',
        'xl': '16px'
      }
    },
  },
  plugins: [
    // Custom plugin for design system utilities
    function({ addUtilities, addComponents, theme }) {
      // Focus ring utilities
      addUtilities({
        '.focus-ring': {
          '&:focus': {
            outline: 'none',
            boxShadow: theme('boxShadow.focus-ring')
          }
        },
        '.focus-ring-inset': {
          '&:focus': {
            outline: 'none',
            boxShadow: `inset ${theme('boxShadow.focus-ring')}`
          }
        }
      })

      // Text utilities
      addUtilities({
        '.text-balance': {
          textWrap: 'balance'
        },
        '.text-pretty': {
          textWrap: 'pretty'
        }
      })

      // Accessibility utilities
      addUtilities({
        '.sr-only': {
          position: 'absolute',
          width: '1px',
          height: '1px',
          padding: '0',
          margin: '-1px',
          overflow: 'hidden',
          clip: 'rect(0, 0, 0, 0)',
          whiteSpace: 'nowrap',
          border: '0'
        },
        '.not-sr-only': {
          position: 'static',
          width: 'auto',
          height: 'auto',
          padding: '0',
          margin: '0',
          overflow: 'visible',
          clip: 'auto',
          whiteSpace: 'normal'
        }
      })

      // Brand component styles
      addComponents({
        '.btn-primary': {
          backgroundColor: theme('colors.gold-ochre'),
          color: theme('colors.primary-indigo'),
          padding: `${theme('spacing.sm')} ${theme('spacing.lg')}`,
          borderRadius: theme('borderRadius.md'),
          fontWeight: '500',
          fontSize: theme('fontSize.body-base[0]'),
          lineHeight: theme('fontSize.body-base[1].lineHeight'),
          transition: 'all 0.2s ease',
          boxShadow: theme('boxShadow.elevation-2'),
          '&:hover': {
            backgroundColor: theme('colors.accent.500'),
            transform: 'translateY(-1px)',
            boxShadow: theme('boxShadow.elevation-3')
          },
          '&:focus': {
            outline: 'none',
            boxShadow: `${theme('boxShadow.elevation-3')}, ${theme('boxShadow.focus-ring')}`
          },
          '&:active': {
            transform: 'translateY(0)',
            boxShadow: theme('boxShadow.elevation-1')
          }
        },
        '.btn-secondary': {
          backgroundColor: 'transparent',
          color: theme('colors.primary-lavender'),
          border: `1px solid ${theme('colors.primary-lavender')}`,
          padding: `${theme('spacing.sm')} ${theme('spacing.lg')}`,
          borderRadius: theme('borderRadius.md'),
          fontWeight: '500',
          fontSize: theme('fontSize.body-base[0]'),
          lineHeight: theme('fontSize.body-base[1].lineHeight'),
          transition: 'all 0.2s ease',
          '&:hover': {
            backgroundColor: theme('colors.primary-lavender'),
            color: theme('colors.cloud-white'),
            transform: 'translateY(-1px)',
            boxShadow: theme('boxShadow.elevation-2')
          },
          '&:focus': {
            outline: 'none',
            boxShadow: theme('boxShadow.focus-ring')
          }
        },
        '.card-mystical': {
          backgroundColor: theme('colors.cloud-white'),
          borderRadius: theme('borderRadius.xl'),
          padding: theme('spacing.lg'),
          boxShadow: theme('boxShadow.mystical'),
          border: `1px solid rgba(191, 170, 227, 0.1)`,
          transition: 'all 0.3s ease',
          '&:hover': {
            transform: 'translateY(-2px)',
            boxShadow: theme('boxShadow.elevation-4')
          }
        }
      })
    }
  ],
}
