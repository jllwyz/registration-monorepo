import { fastify } from 'fastify';
import type { Config } from '../config.js';

// 使用 declare 关键字增加 Fastify 的全局变量
declare module 'fastify' {
  interface FastifyJWT {
    user: { accountName: string };
  }
}
function buildServer(config: Config): ReturnType<typeof fastify> {
  const pino = config.PRETTY_PRINT
    ? {
        transport: {
          target: 'pino-pretty',
          options: {
            translateTime: 'HH:MM:ss Z',
            ignore: 'pid,hostname',
          },
        },
      }
    : {};

  const opts = {
    ...config,
    logger: {
      level: config.LOG_LEVEL,
      ...pino,
    },
  };
  const server = fastify(opts);

  // 注册插件
  server.register(import('./plugins/my-authenticate.js'), {
    JWT_SECRET: opts.JWT_SECRET,
  });

  server.log.info('Fastify 完成启动！');
  // 动态 import 注册路由插件 —— 注册controller的路由
  server.register(import('./routes/users.js'));
  server.register(import('./routes/user/index.js'));
  server.register(import('./routes/login.js'));
  // 注册插件，并设置了前缀“/v1”。这样，所有的路由都会在“/v1”之后继续，如/v1/user/verification-code
  server.register(import('./routes/user/verification-code/index.js'), { prefix: '/v1' });
  server.register(import('./routes/user/index.js'), { prefix: '/v1' });
  server.register(import('./routes/login.js'), { prefix: '/v1' });
  server.register(import('./routes/activity/publish/index.js'), { prefix: '/v1' });
  server.register(import('./routes/activity/online/index.js'), { prefix: '/v1' });
  server.register(import('./routes/activity/done/index.js'), { prefix: '/v1' });
  server.register(import('./routes/activity/cancel/index.js'), { prefix: '/v1' });
  server.register(import('./routes/activity/join/index.js'), { prefix: '/v1' });
  server.register(import('./routes/activities/index.js'), { prefix: '/v1' });

  return server;
}

export default buildServer;
