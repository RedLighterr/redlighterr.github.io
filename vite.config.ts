import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Küçük dosyalar `data:` URI olarak gömülmesin: CSP `img-src 'self'` data:'yı engeller (scripts/prerender.mjs).
    assetsInlineLimit: 0,
  },
})
