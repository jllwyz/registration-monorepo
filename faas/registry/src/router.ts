import { Application, Router } from '@oak/oak';
import cfg from '../cfg.json' with { type: 'json' };
import * as HealthCheck from './healthcheck/mod.ts';
import * as DBHandle from './db/mod.ts';
export async function start() {
  const router = new Router();

  // 为 /v1/healthcheck 路径指定getHandler函数。
  router.get('/v1/healthcheck', HealthCheck.getHandler);
  router.get('/debug/db', DBHandle.getHandler);

  const app = new Application();
  app.use(router.routes());
  app.use(router.allowedMethods());
  console.log(`注册服务器运行在 http://localhost:${cfg.serverPort}`);
  await app.listen(`localhost:${cfg.serverPort}`);
}
