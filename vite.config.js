import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [vue()],
  server: {
    proxy: {
      // 本地开发时，把 /api 开头的请求转发到 Worker 的地址
      '/api': {
        target: 'http://127.0.0.1:8787', // 这是 Wrangler 默认的 Worker 端口
        changeOrigin: true,
        ws: true, // 👈 关键：开启 WebSocket 代理
      }
    }
  },
  build: {
    outDir: 'dist'
  },
})