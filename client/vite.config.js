import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import dotenv from 'dotenv';
dotenv.config();

const serverApi =
  process.env.VITE_API_URL || process.env.server_api || 'http://localhost:5000';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api': {
        target: serverApi,
        changeOrigin: true,
      },
    },
  },
})
