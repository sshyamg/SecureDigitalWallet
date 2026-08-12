import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const rootDir = path.resolve(__dirname, '..')
const certDir = path.join(rootDir, '.cert')

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: '0.0.0.0',
    port: 5173, // or your preferred port
    https: {
      key: fs.readFileSync(path.join(certDir, 'dev-key.pem')),
      cert: fs.readFileSync(path.join(certDir, 'dev-cert.pem')),
    },
    proxy: {
      // Forward API calls to backend running on the admin machine
      '/api': {
        target: 'https://localhost:3000',
        changeOrigin: true,
        secure: false, // allow self-signed backend cert in dev
      },
    },
  },
})
