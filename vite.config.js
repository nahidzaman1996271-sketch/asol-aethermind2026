import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { defineConfig } from 'vite'

// Static frontend only. No API proxy, no server code.
export default defineConfig({
  plugins: [react(), tailwindcss()],
})
