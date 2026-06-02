import { defineConfig } from 'vite';

export default defineConfig({
  // Root is project root (index.html lives here)
  root: '.',

  build: {
    // Output to dist/ — Vercel picks this up automatically
    outDir: 'dist',
    emptyOutDir: true,

    rollupOptions: {
      input: {
        main: './index.html',
      },
    },

    // Minify for production
    minify: 'esbuild',

    // Generate source maps for easier debugging
    sourcemap: false,

    // Chunk size warning limit (KB)
    chunkSizeWarningLimit: 600,
  },

  server: {
    port: 3000,
    open: true,
  },

  preview: {
    port: 4173,
  },
});
