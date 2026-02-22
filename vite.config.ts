import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
  resolve: {
    alias: {
      // Path aliases — cleaner imports
      // Instead of: import X from '../../../components/atoms/Badge'
      // We write: import X from '@/components/atoms/Badge'
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
  },
})