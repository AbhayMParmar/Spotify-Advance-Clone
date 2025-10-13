import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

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
    rollupOptions: {
      external: [
        'express', 'mongoose', 'mongodb', 'bcrypt', 'jsonwebtoken', 
        'cloudinary', 'multer', 'cookie-parser', 'dotenv', 'path',
        'fs', 'os', 'crypto', 'http', 'https', 'url', 'util',
        'stream', 'zlib', 'buffer', 'events', 'assert', 'querystring'
      ],
    },
  },
  define: {
    'process.env': '{}',
    'global': 'globalThis',
  },
})