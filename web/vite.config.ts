// vite.config.ts
import { defineConfig } from 'vite'
import { resolve } from 'path'
import react from '@vitejs/plugin-react-swc'
import { tanstackRouter } from '@tanstack/router-plugin/vite'

export default defineConfig({
  resolve: {
    alias: {
      '@': resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
    strictPort: true, // Prevents Vite from jumping to 3001
    host: '127.0.0.1', // Forces IPv4 (Fixes the "Google hbci" ghosting)
    hmr: {
      protocol: 'ws',
      host: '127.0.0.1',
    },
  },
  plugins: [tanstackRouter(), react()],
})
