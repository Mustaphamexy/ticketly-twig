import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [tailwindcss()],
  build: {
    outDir: 'public',
    emptyOutDir: false,
    rollupOptions: {
      input: 'src/styles/input.css',
      output: {
        assetFileNames: 'css/main.css'
      }
    }
  },
  server: {
    host: true,
    port: 4000
  }
})
