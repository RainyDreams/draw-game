<!-- src/App.vue -->
<template>
  <div class="app">
    <!-- 路由导航链接（替代 a 标签，避免页面刷新） -->
    <nav>
      <router-link to="/home">首页</router-link>
      <router-link to="/about">关于</router-link>
    </nav>
    <!-- 路由出口：匹配的页面组件会渲染在这里 -->
    <router-view />
  </div>
</template>

<style scoped>
/* 可选：给激活的导航链接加样式（router-link 自带 router-link-active 类） */
.router-link-active {
  color: red;
  font-weight: bold;
}
</style>