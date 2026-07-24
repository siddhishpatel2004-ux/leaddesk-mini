import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // Pinned so the port stays predictable alongside other local projects
  // (and matches the backend's allowed CORS origins).
  server: {
    port: 5174,
    strictPort: true,
  },
})
