// router/index.js
import Vue from 'vue'
import VueRouter from 'vue-router'

// 导入视图组件
import Welcome from '../views/Welcome.vue'
import Home from '../views/Home.vue'
import Play from '../views/Game/Play.vue'
import LeaderBoard from '../views/LeaderBoard.vue'
import Settings from '../views/Settings.vue'

Vue.use(VueRouter)

const routes = [
  {
    path: '/',
    redirect: '/welcome' // 默认重定向到欢迎页
  },
  {
    path: '/welcome',
    name: 'Welcome',
    component: Welcome
  },
  {
    path: '/home',
    name: 'Home',
    component: Home
  },
  {
    path: '/play',
    name: 'Play',
    component: Play
  },
  {
    path: '/leaderboard',
    name: 'LeaderBoard',
    component: LeaderBoard
  },
  {
    path: '/settings',
    name: 'Settings',
    component: Settings
  }
]

const router = new VueRouter({
  mode: 'history', // 可选：history 或 hash 模式
  base: process.env.BASE_URL,
  routes
})

export default router