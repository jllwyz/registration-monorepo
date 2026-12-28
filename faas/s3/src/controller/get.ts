import { getFileStream } from '../service/mod.ts';
import { log } from '../utils/logger.ts';
import { Status } from './deps.ts';
import { HandlerOptions } from './types.ts';
import { getContentType } from './get-content-type.ts';

/*
在获取正常的情况下，创建一个新的HTTP响应对象，将文件数据流作为响应正文，并设置响应头。在异常状态时，写入日志，并且回传响应的错误码。
由于写入时，文件都做了gzip压缩，所以回传的头文件中加入ˈcontent-encodingˈ：ˈgzipˈ。
*/
export async function getHandler({ req, id }: HandlerOptions): Promise<Response> {
  const relativePath = new URL(req.url).pathname.replace('/s3/v1', '');
  try {
    const { size, fileStream } = await getFileStream(relativePath);
    return new Response(fileStream, {
      status: Status.OK,
      headers: {
        'content-length': size.toString(),
        'content-type': getContentType(relativePath),
        'content-encoding': 'gzip',
      },
    });
  } catch (err) {
    log.critical(`${id}[get][controller] 捕获异常 ${(err as Error).message}`);
    if (err instanceof Deno.errors.NotFound) {
      return new Response(null, { status: Status.NotFound });
    }
    if (err instanceof Deno.errors.BadResource) {
      return new Response(null, { status: Status.UnprocessableEntity });
    }
    return new Response(null, { status: Status.InternalServerError });
  }
}
