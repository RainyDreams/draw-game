import { createApp } from 'vue'
import App from './App.vue'
import './style.css'
import router from './router/index'
const app = createApp(App)
// 挂载路由
app.use(router)
app.mount('#app')