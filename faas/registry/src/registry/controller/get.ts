import { Context } from '@oak/oak';
import { getAll } from '../service/get-all.ts';

export function getHandler(ctx: Context) {
  ctx.response.body = {
    registry: getAll(),
  };
}
