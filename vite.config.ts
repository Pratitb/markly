import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
})

// the tailwind vite plugin does 4 things:
// 1. watches markup files and generates classes
// 2. converts classes to regular css
// 3. HMR for tailwind
// 4. unused styles, prefixes, minifies
