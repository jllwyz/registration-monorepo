import { Application, Router } from '@oak/oak';
import cfg from '../cfg.json' with { type: 'json' };
import * as HealthCheck from './healthcheck/mod.ts';
import * as DBHandle from './db/mod.ts';
import * as Registry from './registry/mod.ts';

export async function start() {
  const router = new Router();

  router
    .get('/v1/healthcheck', HealthCheck.getHandler)
    .get('/debug/db', DBHandle.getHandler)
    .get('/v1/registry', Registry.getHandler)
    .post('/v1/registry', Registry.postHandler)
    .delete('/v1/registry', Registry.deleteHandler);

  const app = new Application();
  app.use(router.routes());
  app.use(router.allowedMethods());
  console.log(`注册服务器运行在 http://localhost:${cfg.serverPort}`);
  await app.listen(`localhost:${cfg.serverPort}`);
}
