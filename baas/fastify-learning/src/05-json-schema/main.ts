// baas/fastify-learning/src/05-json-schema/main.ts
import { fastify } from 'fastify';

const server = fastify({
  logger: {
    transport: {
      target: 'pino-pretty',
      options: {
        translateTime: 'HH:MM:ss Z',
        ignore: 'pid,hostname',
      },
    },
  },
});

// body 中请求的 JSON 为 { param: 'name' } 的 JSON Schema，如下
const schema = {
  body: {
    type: 'object',
    required: ['param'],
    properties: {
      param: { type: 'number', minLength: 1 },
    },
  },
};

// 将 schema 作为 post 函数的第二个参数传入
server.post('/user', { schema }, async (request, reply) => {
  reply.send(request.body);
});

server.listen(
  {
    port: 3000,
  },
  (err, address) => {
    if (err) throw err;
    server.log.info(`服务运行在: ${address}`);
  },
);
