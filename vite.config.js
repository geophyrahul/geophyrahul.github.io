import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// This is a user/organization GitHub Pages site (geophyrahul.github.io),
// so it is served from the domain root and needs base: '/'.
export default defineConfig({
  plugins: [react()],
  base: '/',
})
