import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import { rmSync } from 'node:fs'
import { resolve } from 'node:path'

export default defineConfig({
  plugins: [
    react(),
    tailwindcss(),
    {
      name: 'exclude-unverified-sample-models',
      apply: 'build',
      closeBundle() {
        for (const directory of ['models','peachweb/models']) rmSync(resolve('dist',directory), { recursive: true, force: true })
      },
    },
  ],
})
