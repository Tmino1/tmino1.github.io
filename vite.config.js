import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import content from './plugins/content.js'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), content()],
})
