import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

export default defineConfig({
  base: process.env.GITHUB_ACTIONS ? '/Dyslexia-Friendly-Reading-Assistant-Website/' : '/',
  plugins: [react(), tailwindcss()],
})
