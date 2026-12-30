import { fastify } from 'fastify';
import { default as jwt } from '@fastify/jwt';
import type { Config } from './config.js';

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
  server.register(jwt, {
    secret: opts.JWT_SECRET,
  });

  server.log.info('Fastify 完成启动！');
  // 动态 import 注册路由插件 —— 注册controller的路由
  server.register(import('./routes/users.js'));
  server.register(import('./routes/login.js'));

  return server;
}

export default buildServer;
