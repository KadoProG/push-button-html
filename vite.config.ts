import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [react()],
  // GitHub Pages では /push-button-html/ の下に置かれるので、相対パスで読み込む
  base: './',
  // light-dark() を変換させず、そのまま出力する
  build: { cssTarget: ['chrome123', 'safari17.5', 'firefox120'] },
});
