// baas/fastify-learning/src/10-pluggable-jwt/test/authenticate.test.ts
import { describe, expect, it, vi } from 'vitest';
import { fastify } from 'fastify';
import errors from 'http-errors';

// 由于在调用authenticate前，必须让server完成插件注册，而插件注册使用了动态import功能，所以需要把buildServer函数改为一个异步函数
async function buildServer(opts: { JWT_SECRET: string }) {
  return fastify().register(import('../src/plugins/my-authenticate.js'), opts);
}

describe('认证', () => {
  it('失败：认证失败', async () => {
    const server = await buildServer({
      JWT_SECRET: 'supersecret',
    });

    const error = new errors.Unauthorized();
    const jwtVerify = vi.fn(() => 'returns');
    const send = vi.fn(() => 'returns');
    const req: any = {
      jwtVerify: jwtVerify.mockRejectedValue(error),
    };
    const reply: any = { send };

    // @ts-expect-error await for fastify build
    await server.authenticate(req, reply);

    expect((send.mock.lastCall as any[])[0]).toEqual(error);
  });

  it('成功：认证成功', async () => {
    const server = await buildServer({
      JWT_SECRET: 'supersecret',
    });

    const jwtVerify = vi.fn();
    const send = vi.fn();
    const req: any = {
      jwtVerify: jwtVerify.mockReturnValue(''),
    };
    const reply: any = { send };

    // @ts-expect-error await for fastify build
    await server.authenticate(req, reply);

    expect(send).toHaveBeenCalledTimes(0);
  });
});
