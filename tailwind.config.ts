import type { Config } from 'tailwindcss'

// Tailwind v4 is configured primarily in src/App.css (@theme inline).
// This file is referenced via @config for anything that still needs JS config.
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
} satisfies Config
