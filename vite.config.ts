import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // light-dark() を変換させず、そのまま出力する
  build: { cssTarget: ['chrome123', 'safari17.5', 'firefox120'] },
});
