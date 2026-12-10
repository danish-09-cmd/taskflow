import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vercel detects Vite automatically. For GitHub Pages, set `base` to
// `'/<repository-name>/'` before building so asset paths match the project URL.
export default defineConfig({
  plugins: [react()],
});
