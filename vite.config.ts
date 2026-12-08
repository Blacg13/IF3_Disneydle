import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  // Chemins relatifs : le site marche à n'importe quelle adresse (GitHub Pages, Vercel…)
  base: './',
})
