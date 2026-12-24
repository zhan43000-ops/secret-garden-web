import { defineConfig } from 'vite';
export default defineConfig({ base: './', server: { port: 5199 }, build: { target: 'es2022', chunkSizeWarningLimit: 6000, assetsInlineLimit: 0 }, worker: { format: 'es' } });
