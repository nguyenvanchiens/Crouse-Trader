import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { lessonMeta } from './scripts/lesson-meta.mjs';

export default defineConfig({
  plugins: [lessonMeta(), react()],
  server: { port: 5392, open: false },
  preview: { port: 5392 },
  build: { chunkSizeWarningLimit: 700 }
});
