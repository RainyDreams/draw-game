// 1. 定义 Durable Object 类 - 核心业务逻辑
export class Counter {
  // 构造函数，初始化 DO 状态
  constructor(state, env) {
    this.state = state;
    this.env = env;
    // 启用自动事务化存储，简化状态操作
    this.state.blockConcurrencyWhile(async () => {});
  }

  // 处理所有发送到 DO 的请求
  async fetch(request) {
    // 解析请求 URL，获取操作类型
    const url = new URL(request.url);
    const path = url.pathname;

    // 从持久化存储中获取当前计数值，初始值为 0
    let count = (await this.state.storage.get("count")) || 0;

    // 根据不同路径执行不同操作
    switch (path) {
      // 增加计数
      case "/increment":
        count++;
        await this.state.storage.put("count", count);
        return new Response(JSON.stringify({ count }), {
          headers: { "Content-Type": "application/json" },
        });
      
      // 减少计数
      case "/decrement":
        count--;
        await this.state.storage.put("count", count);
        return new Response(JSON.stringify({ count }), {
          headers: { "Content-Type": "application/json" },
        });
      
      // 获取当前计数
      case "/get":
        return new Response(JSON.stringify({ count }), {
          headers: { "Content-Type": "application/json" },
        });
      
      // 重置计数
      case "/reset":
        await this.state.storage.put("count", 0);
        return new Response(JSON.stringify({ count: 0 }), {
          headers: { "Content-Type": "application/json" },
        });
      
      // 未知路径
      default:
        return new Response("Not found", { status: 404 });
    }
  }
}

// 2. Worker 入口函数 - 处理外部请求，路由到 DO 实例
export default {
  async fetch(request, env, ctx) {
    try {
      // 解析请求 URL
      const url = new URL(request.url);
      // 提取 DO 实例 ID（支持自定义 ID 或自动生成）
      const instanceId = url.searchParams.get("id") || "default-counter";
      // 获取 DO 命名空间，并创建/获取指定 ID 的实例
      const counter = env.COUNTER_DO.idFromName(instanceId);
      const counterStub = env.COUNTER_DO.get(counter);
      // 将请求转发到 DO 实例
      return counterStub.fetch(request);
    } catch (error) {
      // 错误处理
      return new Response(`Error: ${error.message}`, { status: 500 });
    }
  },
};