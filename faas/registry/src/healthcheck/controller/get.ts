import { Context } from '@oak/oak';
import { healthStatus } from '../service/health-status.ts';

export function getHandler(ctx: Context) {
  ctx.response.body = {
    ...healthStatus(),
  };
}
