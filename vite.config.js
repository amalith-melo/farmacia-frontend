import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react' // Cambiamos 'react-swc' por el que tienes instalado
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
  ],
})