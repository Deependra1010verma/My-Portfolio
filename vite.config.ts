import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  appType: 'mpa',
  plugins: [
    react(),
    {
      name: 'portfolio-dev-pages',
      configureServer(server) {
        server.middlewares.use((request, _response, next) => {
          if (request.headers.accept?.includes('text/html') && /^\/(work\/[^/?]+\/?|resume\/?)($|\?)/.test(request.url ?? '')) {
            request.url = '/index.html'
          }
          next()
        })
      },
    },
  ],
})
