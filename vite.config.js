// vite.config.js
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig, loadEnv } from 'vite'

// https://vite.dev
export default defineConfig(({ mode }) => {
  // The '' loads every variable in .env.local, not only the VITE_ ones.
  // This file runs in Node on your computer, so the key never reaches the browser.
  const env = loadEnv(mode, process.cwd(), '')

  return {
    devtools: {
      // Remove this `apply` property to enable devtools for build as well
      apply: 'serve',
    },
    plugins: [
      react(),
      tailwindcss(),
    ],
    server: {
      proxy: {
        '/api/chat': {
          target: 'https://openrouter.ai',
          changeOrigin: true,
          rewrite: () => '/api/v1/chat/completions',
          headers: {
            Authorization: `Bearer ${env.OPENROUTER_API_KEY}`,
          },
        },
      },
    },
  }
})

