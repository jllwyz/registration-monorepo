import { fastify } from 'fastify';

function buildServer(): ReturnType<typeof fastify> {
  const server = fastify({
    logger: {
      transport: {
        target: 'pino-pretty',
        options: {
          // 将时间转换为本地系统的时区
          translateTime: 'SYS:standard',
          ignore: 'pid,hostname',
        },
      },
    },
  });
  server.log.info('Fastify 完成启动！');
  // 动态 import 注册路由插件 —— 注册controller的路由
  server.register(import('./routes/users.js'));
  server.register(import('./routes/login.js'));

  return server;
}

export default buildServer;
