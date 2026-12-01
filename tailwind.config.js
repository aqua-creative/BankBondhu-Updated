import plugin from 'tailwindcss/plugin.js';

// Flatten the public color theme without relying on Tailwind's internal modules.
function flattenColors(colors, prefix = '') {
  return Object.entries(colors).flatMap(([key, value]) => {
    const name = key === 'DEFAULT' ? prefix : [prefix, key].filter(Boolean).join('-');
    return typeof value === 'object' ? flattenColors(value, name) : [[`--${name}`, value]];
  });
}

/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  darkMode: 'class',
  // Existing pages own their element styles; avoid resetting the legacy UI.
  corePlugins: { preflight: false },
  theme: {
    extend: {
      animation: { aurora: 'aurora 60s linear infinite' },
      keyframes: { aurora: {
        from: { backgroundPosition: '50% 50%, 50% 50%' },
        to: { backgroundPosition: '350% 50%, 350% 50%' },
      } },
      colors: {
        background: 'hsl(var(--background))', foreground: 'hsl(var(--foreground))',
        primary: { DEFAULT: 'hsl(var(--primary))', foreground: 'hsl(var(--primary-foreground))' },
        secondary: { DEFAULT: 'hsl(var(--secondary))', foreground: 'hsl(var(--secondary-foreground))' },
        muted: { DEFAULT: 'hsl(var(--muted-color))', foreground: 'hsl(var(--muted-foreground))' },
        accent: { DEFAULT: 'hsl(var(--accent-color))', foreground: 'hsl(var(--accent-foreground))' },
        card: { DEFAULT: 'hsl(var(--card))', foreground: 'hsl(var(--card-foreground))' },
        popover: { DEFAULT: 'hsl(var(--popover))', foreground: 'hsl(var(--popover-foreground))' },
        destructive: { DEFAULT: 'hsl(var(--destructive))', foreground: 'hsl(var(--destructive-foreground))' },
        border: 'hsl(var(--border))', input: 'hsl(var(--input))', ring: 'hsl(var(--ring))',
      },
      borderRadius: { lg: 'var(--ui-radius)', md: 'calc(var(--ui-radius) - 2px)', sm: 'calc(var(--ui-radius) - 4px)' },
    },
  },
  plugins: [plugin(({ addBase, theme }) => {
    // Semantic shadcn tokens already contain HSL values; only expose palette values.
    const entries = flattenColors(theme('colors')).filter(([, value]) => !String(value).includes('var('));
    addBase({ ':root': Object.fromEntries(entries) });
  })],
};
