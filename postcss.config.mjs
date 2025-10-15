const config = {
  plugins: {
    '@tailwindcss/postcss': {},  // Correct plugin for Tailwind v4
    autoprefixer: {},            // Required for vendor prefixes
  },
};

export default config;