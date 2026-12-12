import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// The site is served from https://gangadhar-patamsetti.github.io (repo root), so base is '/'.
export default defineConfig({
  base: '/',
  plugins: [react(), tailwindcss()],
})
