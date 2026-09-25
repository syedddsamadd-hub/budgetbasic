/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./src/**/*.{html,ts}'],
  theme: {
    extend: {
      colors: {
        // --- Section 10.1 required palette ---
        primary: {
          light: '#22c55e', // Fresh Green
          DEFAULT: '#166534', // Forest Green
          dark: '#14532d', // Deep Green
        },
        secondary: '#f59e0b', // Warm Gold
        accent: '#3b82f6', // Sky Blue
        success: '#10b981', // Emerald
        danger: '#ef4444', // Coral Red

        // --- Supporting surfaces / text from the same Section 10.1 table ---
        page: {
          light: '#f9fafb', // Page background (light mode)
          dark: '#0f172a', // Page background (dark mode)
        },
        card: {
          light: '#ffffff', // Cards, modals, form containers (light mode)
          dark: '#1e293b', // Cards in dark mode
        },
        ink: {
          DEFAULT: '#1f2937', // Body text (light mode)
          secondary: '#6b7280', // Captions, helper text, placeholders
          onDark: '#f1f5f9', // Text in dark mode / on green backgrounds
        },
        line: '#e5e7eb', // Card borders, table lines, dividers
      },
      fontFamily: {
        heading: ['Poppins', 'Inter', 'Segoe UI', 'system-ui', 'sans-serif'],
        body: ['Inter', 'Nunito Sans', 'Segoe UI', 'system-ui', 'sans-serif'],
      },
      fontSize: {
        // Section 10.2 typography scale
        hero: ['48px', { lineHeight: '1.1', fontWeight: '700' }],
        section: ['32px', { lineHeight: '1.2', fontWeight: '700' }],
        card: ['20px', { lineHeight: '1.3', fontWeight: '600' }],
        body: ['16px', { lineHeight: '1.6', fontWeight: '400' }],
        caption: ['13px', { lineHeight: '1.4', fontWeight: '400' }],
        btn: ['16px', { lineHeight: '1', fontWeight: '600' }],
      },
      borderRadius: {
        card: '16px',
        btn: '10px',
        input: '8px',
      },
      boxShadow: {
        card: '0 2px 8px rgba(0, 0, 0, 0.06)',
        'card-hover': '0 10px 25px rgba(0, 0, 0, 0.1)',
      },
      maxWidth: {
        container: '1200px',
      },
      keyframes: {
        'fade-in-up': {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        'fade-in': {
          '0%': { opacity: '0' },
          '100%': { opacity: '1' },
        },
        pulse: {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.1)' },
        },
        shake: {
          '0%, 100%': { transform: 'translateX(0)' },
          '25%': { transform: 'translateX(-6px)' },
          '75%': { transform: 'translateX(6px)' },
        },
        float: {
          '0%, 100%': { transform: 'translateY(0)' },
          '50%': { transform: 'translateY(-12px)' },
        },
      },
      animation: {
        'fade-in-up': 'fade-in-up 0.6s ease-out both',
        'fade-in': 'fade-in 0.5s ease-out both',
        pulse: 'pulse 2s infinite',
        shake: 'shake 0.4s ease-in-out',
        float: 'float 4s ease-in-out infinite',
      },
    },
  },
  plugins: [],
};
