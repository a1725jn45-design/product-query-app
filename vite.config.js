import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    host: '0.0.0.0',
    allowedHosts: [
      '5173-ikxqk3z2r2z3anrlmgae9-b5c6852f.sg1.manus.computer',
      '5174-ikxqk3z2r2z3anrlmgae9-b5c6852f.sg1.manus.computer',
      'localhost',
      '127.0.0.1',
      '169.254.0.21'
    ]
  }
})
