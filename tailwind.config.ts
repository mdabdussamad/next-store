import type { Config } from 'tailwindcss';
import forms from '@tailwindcss/forms';  // Ensure compatibility with v4

const config: Config = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',  // Include App Router paths if used
  ],
  theme: {
    extend: {},
  },
  plugins: [forms],
};

export default config;