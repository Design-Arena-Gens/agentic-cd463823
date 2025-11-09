import type { Config } from 'tailwindcss';

const config: Config = {
  content: [
    './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
    './src/components/**/*.{js,ts,jsx,tsx,mdx}',
    './src/app/**/*.{js,ts,jsx,tsx,mdx}'
  ],
  theme: {
    extend: {
      colors: {
        primary: '#ff5f58',
        'primary-dark': '#d93d3d',
        accent: '#fbbf24',
        night: '#0f172a'
      },
      backgroundImage: {
        'grid-glow': 'radial-gradient(circle at center, rgba(255,95,88,0.2), transparent 60%)'
      }
    }
  },
  plugins: []
};

export default config;
