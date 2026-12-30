import { describe, expect, it, vi } from 'vitest';
// import buildServer from '../server.js';
import { fastify } from 'fastify';

// 使用vi.fn(()=>ˈreturnsˈ)函数，实现了对登录函数依赖的JWT库的mock，使得测试变得更加简单。
const signMock = vi.fn(() => 'returns');

const buildServer = () => {
  return fastify()
    .decorate('jwt', {
      sign: signMock,
    })
    .register(import('../src/routes/login.js'));
};
describe('POST /login', () => {
  it('错误 400:没有输入账号和密码', async () => {
    const server = buildServer();
    // 使用 `fastify.inject` 做内置注入测试，不用真的监听端口启动服务
    const res = await server.inject({
      url: '/login',
      method: 'POST',
    });
    expect(res.statusCode).toEqual(400);
  });

  it('错误 400:没有输入密码', async () => {
    const server = buildServer();
    const res = await server.inject({
      url: '/login',
      method: 'POST',
      payload: {
        username: '紫霞',
      },
    });
    expect(res.statusCode).toEqual(400);
  });

  it('错误 400:密码错误', async () => {
    const server = buildServer();
    const res = await server.inject({
      url: '/login',
      method: 'POST',
      payload: {
        username: '紫霞',
        password: 'wrong password',
      },
    });
    expect(res.statusCode).toEqual(401);
  });

  it('成功 200:获得一个token', async () => {
    const server = buildServer();
    signMock.mockReturnValueOnce('jwt token');
    const res = await server.inject({
      url: '/login',
      method: 'POST',
      payload: {
        username: 'zixia',
        password: 'zixia',
      },
    });
    expect(res.statusCode).toEqual(200);
    expect((await res.json()).token).toEqual('jwt token');
  });
});
