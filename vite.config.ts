import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  build: {
    rollupOptions: {
      // The auth plugin's web implementation is dynamically imported and
      // only ever loaded on the web platform; it imports 'firebase/auth',
      // an optional peer dependency of the plugin. This app is native-only
      // (Capacitor uses the native plugin on Android and never loads the
      // web chunk), so the import is externalised instead of installing
      // the Firebase JS SDK.
      external: ['firebase/auth'],
    },
  },
});
