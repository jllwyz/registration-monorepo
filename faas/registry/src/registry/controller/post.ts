import { Status, Context } from '@oak/oak';
import { registry } from '../service/registry.ts';

export async function postHandler(ctx: Context) {
  if (!(ctx.request.headers.get('content-type') === 'application/json' && ctx.request.hasBody)) {
    // 只接收JSON格式的Content-Type，否则返回415
    ctx.response.status = Status.UnsupportedMediaType;
    return;
  }

  const payload = await ctx.request.body.json();
  const path = payload.path;
  const filePath = payload.filePath;

  if (!path || !filePath || !Array.isArray(path)) {
    // path和filePath都是必填项，且path必须是数组，否则返回400。
    ctx.response.status = Status.BadRequest;
    return;
  }

  let port;
  try {
    port = registry({
      path,
      filePath,
    });
  } catch (error) {
    // 如果注册失败返回500。
    ctx.response.status = Status.InternalServerError;
    if (error instanceof Deno.errors.AlreadyExists) {
      // 如果路径已经注册，返回错误信息。
      ctx.response.body = {
        errMsg: error.message,
      };
    }
    return;
  }
  ctx.response.body = {
    port,
  };
}
