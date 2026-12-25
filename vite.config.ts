import { existsSync, readFileSync } from 'node:fs'
import { join, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import react from '@vitejs/plugin-react'
import { defineConfig, type Plugin } from 'vite'

const openGymMediaPlugin: Plugin = {
  name: 'opengym-catalogue-media',
  configureServer(server) {
    const dirs: Record<string, [string, string]> = {
      '/exercise-media/still/': ['still', '.webp'],
      '/exercise-media/clip/': ['clip', '.mp4'],
    }
    const root = resolve(fileURLToPath(new URL('.', import.meta.url)), 'openGym/catalogue/media')
    server.middlewares.use((req, res, next) => {
      const url = req.url || ''
      const prefix = Object.keys(dirs).find((p) => url.startsWith(p))
      if (!prefix) return next()
      const [dir, ext] = dirs[prefix]
      const name = decodeURIComponent(url.slice(prefix.length).split('?')[0])
      const file = join(root, dir, name)
      if (!/^\d{4,5}\.(webp|mp4)$/.test(name) || !name.endsWith(ext) || !existsSync(file)) {
        res.statusCode = 404
        return res.end()
      }
      res.setHeader('Content-Type', ext === '.mp4' ? 'video/mp4' : 'image/webp')
      res.end(readFileSync(file))
    })
  },
}

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), openGymMediaPlugin],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('react') || id.includes('react-dom')) return 'vendor-react';
            if (id.includes('framer-motion')) return 'vendor-motion';
            if (id.includes('@supabase')) return 'vendor-supabase';
            if (id.includes('three')) return 'vendor-three';
            if (id.includes('lucide-react')) return 'vendor-icons';
          }
        },
      },
    },
  },
  server: {
    watch: {
      ignored: ['**/openGym/**', '**/dist/**'],
    },
  },
})
