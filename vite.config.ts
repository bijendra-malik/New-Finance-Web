import { defineConfig, loadEnv } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const apiBase = env.VITE_API_BASE_URL || 'https://new-finance-back.onrender.com/api'
  const devApiTarget = apiBase.replace(/\/api\/?$/, '')

  return {
    plugins: [react(), tailwindcss()],
    server: {
      proxy: {
        '/api': {
          target: devApiTarget,
          changeOrigin: true,
        },
      },
    },
    build: {
      rollupOptions: {
        output: {
          manualChunks(id: string) {
            if (id.includes('node_modules')) {
              if (id.includes('react-router') || /node_modules\/react(\/|-dom)/.test(id)) return 'vendor-react';
              if (id.includes('axios')) return 'vendor-api';
            }
          },
        },
      },
    },
  }
})
