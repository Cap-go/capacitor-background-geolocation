import { defineConfig } from 'rolldown';

export default defineConfig({
  input: 'dist/esm/index.js',
  output: [
    {
      file: 'dist/plugin.js',
      format: 'iife',
      name: 'capacitorBackgroundGeolocation',
      globals: {
        '@capacitor/core': 'capacitorExports',
      },
      sourcemap: true,
      codeSplitting: false,
    },
    {
      file: 'dist/plugin.cjs.js',
      format: 'cjs',
      sourcemap: true,
      codeSplitting: false,
    },
  ],
  external: ['@capacitor/core'],
});
