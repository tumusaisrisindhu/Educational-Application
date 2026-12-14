import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// CONCEPT: Vite Plugins
// Transform React JSX and compile Tailwind utilities when Vite serves or builds the app.
export default defineConfig({ plugins: [react(), tailwindcss()] })
