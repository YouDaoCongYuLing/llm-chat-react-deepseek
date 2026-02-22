import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import inspector from 'vite-plugin-dev-inspector'
// https://vite.dev/config/
export default defineConfig({
  plugins: [
    react(),
    inspector(),
  ],
  resolve: {
    alias: {
      '@': '/src'
    },
  },
})




