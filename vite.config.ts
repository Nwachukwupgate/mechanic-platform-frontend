import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// Public website address for canonical links and link previews in index.html. Override with VITE_SITE_URL.
process.env.VITE_SITE_URL ||= 'https://denicksenauto.com'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'),
    },
  },
  server: {
    port: 3000,
  },
})
