import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: 'http://localhost:5000',
        changeOrigin: true,
      },
    },
  },
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    rollupOptions: {
      external: [
        'express',
        'mongoose',
        'mongodb',
        'bcrypt',
        'jsonwebtoken',
        'cloudinary',
        'multer',
        'cookie-parser',
        'dotenv',
        'path',
        'fs',
        'os',
        'crypto'
      ],
    },
  },
  define: {
    'process.env': {},
    'global': 'globalThis',
  },
  resolve: {
    alias: {
      'node:fs': 'fs',
      'node:path': 'path',
      'node:os': 'os',
      'node:crypto': 'crypto'
    }
  }
})