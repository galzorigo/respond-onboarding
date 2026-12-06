import { resolve } from 'node:path'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Multi page build so the folders match the brief:
//   /                          hub page with links to everything
//   /screens/improved-step/    Task 2 prototype
//   /screens/second-screen/    Task 3 screen built by an AI tool
// Storybook is built into dist/storybook by `npm run build:all`.
export default defineConfig({
  // Relative paths, so the build works on GitHub Pages under /respond-onboarding/
  base: './',
  // Multi page app. Unknown paths 404 instead of falling back to the hub,
  // which made relative links stack up (/screens/screens/...).
  appType: 'mpa',
  plugins: [react()],
  server: { port: 3003 },
  build: {
    rollupOptions: {
      input: {
        hub: resolve(__dirname, 'index.html'),
        improvedStep: resolve(__dirname, 'screens/improved-step/index.html'),
        secondScreen: resolve(__dirname, 'screens/second-screen/index.html'),
      },
    },
  },
})
