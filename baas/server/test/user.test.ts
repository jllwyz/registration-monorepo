import { describe, expect, it } from 'vitest';
import buildServer from '../src/server.js';
import config from '../config.js';
describe('POST /login', () => {
  it('返回值不符合 JSON Schema', async () => {
    const server = buildServer(config);
    // 使用 `fastify.inject` 做内置注入测试，不用真的监听端口启动服务
    const res = await server.inject({
      url: '/users',
      method: 'GET',
    });
    expect(res.statusCode).toEqual(500);
  });
});
