/** @type {import('tailwindcss').Config} */
export default {
  // 关键：指定哪些文件包含 Tailwind 类名，否则打包后没样式
  content: [
    "./index.html",
    "./src/**/*.{vue,js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // 腾讯/阿里风格色板
        'ali-blue': '#1677FF',   // 支付宝/AntDesign 蓝
        'wx-green': '#07C160',   // 微信绿
        'wx-bg': '#EDEDED',      // 微信背景灰
        
        // 马年春节限定色板
        'cny-red': '#D92E2E',    // 春联红
        'cny-dark-red': '#A61B1B', // 深红
        'cny-gold': '#FFD700',   // 金元宝
        'cny-bg': '#FFF5EB',     // 暖色背景
      },
      fontFamily: {
        // 优化中文显示
        sans: [
          '-apple-system', 
          'BlinkMacSystemFont', 
          '"Segoe UI"', 
          'Roboto', 
          '"Helvetica Neue"', 
          'Arial', 
          '"PingFang SC"', 
          '"Hiragino Sans GB"', 
          '"Microsoft YaHei"', 
          'sans-serif'
        ],
      }
    },
  },
  plugins: [],
}