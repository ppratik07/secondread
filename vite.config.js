import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Share tags need absolute URLs. Vercel supplies the production domain at build time,
// so adding a custom domain there needs a redeploy and no code change.
const host = process.env.VERCEL_PROJECT_PRODUCTION_URL
process.env.VITE_SITE_URL ??= host ? `https://${host}` : 'http://localhost:5173'

export default defineConfig({ plugins: [react()] })
