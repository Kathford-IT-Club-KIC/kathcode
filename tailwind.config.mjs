/** @type {import('tailwindcss').Config} */
export default {
  content: ['./src/**/*.{astro,html,js,jsx,md,mdx,svelte,ts,tsx,vue}'],
  theme: {
    extend: {
      colors: {
        // The three brand colors — do not add black, grey, or other UI colors.
        white: '#FFFFFF',
        midnight: '#0B1033',
        cyan: '#2CB3E3',

        brand: {
          white: '#FFFFFF',
          midnight: '#0B1033',
          cyan: '#2CB3E3',
        },

        // Semantic aliases
        surface: {
          DEFAULT: '#FFFFFF',
          dark: '#0B1033',
          accent: '#2CB3E3',
        },
        ink: {
          DEFAULT: '#0B1033',
          inverse: '#FFFFFF',
          accent: '#2CB3E3',
        },
        line: {
          DEFAULT: '#0B1033',
          inverse: '#FFFFFF',
          accent: '#2CB3E3',
        },
      },

      fontFamily: {
        display: ['"Jersey 15"', 'system-ui', 'sans-serif'],
        sans: ['Poppins', 'system-ui', 'sans-serif'],
        body: ['Poppins', 'system-ui', 'sans-serif'],
      },

      fontWeight: {
        regular: '400',
        semibold: '600',
        bold: '700',
      },

      fontSize: {
        // Brand-guide / document scale
        'display-1': ['60px', { lineHeight: '60px' }],
        'display-2': ['40px', { lineHeight: '40px' }],
        'swatch-title': ['38px', { lineHeight: '38px' }],
        'code-tag': ['34px', { lineHeight: '37.4px' }],
        'display-sample': ['64px', { lineHeight: '64px' }],
        'heading-3': ['16px', { lineHeight: '20.8px', fontWeight: '700' }],
        body: ['16px', { lineHeight: '23.2px' }],
        label: ['16px', { lineHeight: '23.2px', fontWeight: '600' }],
        'hex-label': ['16px', { lineHeight: '16px', fontWeight: '600' }],
        small: ['14px', { lineHeight: '19.6px' }],
        'small-strong': ['14px', { lineHeight: '19.6px', fontWeight: '700' }],

        // Poster / social-artboard scale (minimum values; max is 180px / 56px)
        'poster-display': ['110px', { lineHeight: '0.95' }],
        'poster-bold': ['44px', { lineHeight: '1' }],
        'poster-detail': ['32px', { lineHeight: '1.45' }],
      },

      spacing: {
        // Values observed in the brand guide
        '4.5': '18px',
        '5.5': '22px',
        '7.5': '30px',
        18: '72px',

        // Semantic layout aliases
        gutter: '72px',
        section: '20px',
        'heading-gap': '6px',
        'grid-sm': '12px',
        'grid-md': '14px',
        'grid-lg': '20px',
        'grid-xl': '32px',
        'grid-2xl': '36px',
        'list-row': '8px',
        'list-col': '28px',
        'caption-gap': '8px',
        'figure-gap': '6px',
        'checkbox-indent': '30px',
      },

      borderWidth: {
        DEFAULT: '2px',
        2: '2px',
        3: '3px',
      },

      // Square corners across the system; rounded-full is reserved for the badge plate.
      borderRadius: {
        none: '0',
        DEFAULT: '0',
        sm: '0',
        md: '0',
        lg: '0',
        xl: '0',
        '2xl': '0',
        '3xl': '0',
        full: '9999px',
      },

      boxShadow: {
        none: 'none',
        DEFAULT: 'none',
      },

      dropShadow: {
        none: 'none',
        DEFAULT: 'none',
      },

      minHeight: {
        swatch: '150px',
      },

      width: {
        checkbox: '24px',
      },

      height: {
        checkbox: '24px',
      },
    },
  },
  plugins: [],
};
