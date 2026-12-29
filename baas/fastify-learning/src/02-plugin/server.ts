// baas/fastify-learning/src/02-plugin/server.ts
import { fastify } from 'fastify';

function buildServer(): ReturnType<typeof fastify> {
  const server = fastify();

  // 动态 import 注册路由插件
  server.register(import('./routes/users.js'));

  return server;
}

export default buildServer;
