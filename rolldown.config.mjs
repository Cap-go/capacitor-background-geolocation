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
      strict: false,
      intro: "'use strict';",
    },
    {
      file: 'dist/plugin.cjs.js',
      format: 'cjs',
      sourcemap: true,
      codeSplitting: false,
      strict: true,
    },
  ],
  external: ['@capacitor/core'],
});
