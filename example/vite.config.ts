import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: [
      {
        find: '@rqdhw3n/react-access-control/router',
        replacement: fileURLToPath(new URL('../src/router/index.ts', import.meta.url))
      },
      {
        find: '@rqdhw3n/react-access-control',
        replacement: fileURLToPath(new URL('../src/index.ts', import.meta.url))
      }
    ]
  }
});
