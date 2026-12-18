import { fileURLToPath } from 'node:url'
import tailwind from '@tailwindcss/vite'
import { tanstackStart } from '@tanstack/react-start/plugin/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import { expertisePaths } from './src/expertise'

export default defineConfig(({ command }) => ({
  plugins: [
    tailwind(),
    tanstackStart(command === 'build' ? {
      pages: ['/', ...expertisePaths, '/about', '/impact', '/initiatives/clean-senegal', '/resources', '/legal', '/privacy'].map((path) => ({ path })),
      prerender: { enabled: true, concurrency: 1, crawlLinks: false },
    } : undefined),
    react(),
  ],
  resolve: { alias: { '@': fileURLToPath(new URL('./src', import.meta.url)) } },
}))
