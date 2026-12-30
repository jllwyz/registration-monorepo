// baas/fastify-learning/src/07-test/test/login.test.ts
import { describe, expect, it } from 'vitest';
import buildServer from '../server.js';

describe('POST /login', () => {
  it('错误 400:错误的参数', async () => {
    const server = buildServer();
    // 使用 `fastify.inject` 做内置注入测试，不用真的监听端口启动服务
    const res = await server.inject({
      url: '/login',
      method: 'POST',
      payload: {
        name: '紫霞',
        passcode: 'zixia',
      },
    });
    expect(res.statusCode).toEqual(400);
  });

  it('成功 200:返回传入的参数', async () => {
    const server = buildServer();
    const res = await server.inject({
      url: '/login',
      method: 'POST',
      payload: {
        username: '紫霞',
        password: 'zixia',
      },
    });
    expect(res.statusCode).toEqual(200);
    expect(await res.json()).toEqual({
      username: '紫霞',
      password: 'zixia',
    });
  });
});
