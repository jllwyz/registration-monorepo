// baas/fastify-learning/src/07-test/test/user.test.ts
import { describe, expect, it } from 'vitest';
import buildServer from '../server.js';

describe('POST /login', () => {
  it('返回值不符合 JSON Schema', async () => {
    const server = buildServer();
    // 使用 `fastify.inject` 做内置注入测试，不用真的监听端口启动服务
    const res = await server.inject({
      url: '/users',
      method: 'GET',
    });
    expect(res.statusCode).toEqual(500);
  });
});
