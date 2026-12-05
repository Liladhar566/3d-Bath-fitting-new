import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// https://vite.dev/config/
export default defineConfig(({ mode }) => {
  const client = (mode === 'development' || mode === 'production') ? 'demo' : mode

  return {
    plugins: [
      react(),
      {
        name: 'prune-other-clients',
        apply: 'build',
        closeBundle() {
          const clientsOutDir = path.resolve(__dirname, 'dist/clients')
          if (!fs.existsSync(clientsOutDir)) return
          for (const entry of fs.readdirSync(clientsOutDir, { withFileTypes: true })) {
            if (entry.isDirectory() && entry.name !== client) {
              fs.rmSync(path.join(clientsOutDir, entry.name), { recursive: true, force: true })
            }
          }
        },
      },
    ],
    define: {
      __CLIENT_ID__: JSON.stringify(client),
    },
    resolve: {
      alias: {
        '@client': path.resolve(__dirname, `./src/clients/${client}`),
        '@/clients': path.resolve(__dirname, './src/clients'),
        '@/components': path.resolve(__dirname, './src/components'),
        '@/pages': path.resolve(__dirname, './src/pages'),
        '@/data': path.resolve(__dirname, './src/data'),
        '@/services': path.resolve(__dirname, './src/services'),
        '@/assets': path.resolve(__dirname, './src/assets'),
        '@/config': path.resolve(__dirname, './src/config'),
      },
    },
  }
})
