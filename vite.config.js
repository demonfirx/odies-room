import { defineConfig } from 'vite'
export default defineConfig({ base: './', server: { watch: { ignored: ['**/alat/**'] } }, build: { target: 'es2022', chunkSizeWarningLimit: 1200, rollupOptions: { input: { main: 'index.html', cv: 'cv/index.html' } } } })
