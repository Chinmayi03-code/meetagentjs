import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5174,
    // bind explicitly to IPv4 localhost to avoid IPv6/localhost resolution issues
    host: '127.0.0.1',
  }
})
