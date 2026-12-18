import type { Config } from 'tailwindcss';

// Colors map to CSS variables in src/styles/index.css so themes (e.g. parchment mode) can swap them.
const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`;

export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  theme: {
    extend: {
      colors: {
        bg: v('bg'),
        surface: v('surface'),
        'surface-raised': v('surface-raised'),
        border: v('border'),
        text: v('text'),
        muted: v('text-muted'),
        accent: v('accent'),
        'accent-hover': v('accent-hover'),
        brass: v('brass'),
        correct: v('correct'),
        incorrect: v('incorrect'),
        flag: v('flag'),
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        reading: ['"Source Serif 4 Variable"', 'Georgia', 'serif'],
        sans: ['"Inter Variable"', 'system-ui', 'sans-serif'],
      },
      borderRadius: { card: '10px', btn: '6px' },
      maxWidth: { reading: '68ch', prose: '70ch' },
      transitionDuration: { DEFAULT: '175ms' },
    },
  },
  plugins: [],
} satisfies Config;
