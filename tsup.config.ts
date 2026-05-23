import { defineConfig } from 'tsup';

export default defineConfig({
  clean: true,
  dts: true,
  entry: {
    index: 'src/index.ts',
    router: 'src/router/index.ts'
  },
  external: ['react', 'react-dom', 'react-router-dom'],
  format: ['esm', 'cjs'],
  outExtension({ format }) {
    return {
      js: format === 'cjs' ? '.cjs' : '.js'
    };
  },
  sourcemap: true,
  splitting: false
});
