import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  // Default base is '/'. For GitHub Pages, the predeploy script passes --base.
  plugins: [react()],
  build: {
    // three.js is a single lazy chunk (~506KB raw / ~127KB gzip) used only by
    // the decorative hero. It is deliberately isolated from the main bundle;
    // raise the warning threshold just above it so real regressions still show.
    chunkSizeWarningLimit: 520,
  },
})
