import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// For GitHub Pages project sites set VITE_BASE_PATH=/your-repo-name/ when building.
// For Vercel / Netlify / a user site (username.github.io) leave it as "/".
export default defineConfig({
  base: process.env.VITE_BASE_PATH || '/',
  plugins: [react()],
});
