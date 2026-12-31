// faas/mail/src/req-handler.ts
import { Status } from '../deps.ts';
import { sendMail } from './send-mail.ts';
import { isTemplateDictKey, templateDict } from './template-dict.ts';

// POST /v1/mail/send
export function handlerMaker(method: string, pathPattern: string) {
  return async function reqHandler(req: Request) {
    if (req.method !== method) {
      // 仅处理 method 请求
      return new Response(null, { status: Status.MethodNotAllowed });
    }

    const { pathname: path } = new URL(req.url);
    if (path !== pathPattern) {
      // 仅允许 pathPattern 路径
      return new Response(null, { status: Status.NotFound });
    }

    let topic: keyof typeof templateDict;
    let args;
    let toMail;
    if (
      req.headers.has('content-type') &&
      req.headers.get('content-type')?.startsWith('application/json') &&
      req.body
    ) {
      const bodyJson = await req.json();
      topic = bodyJson.topic;
      args = bodyJson.args;
      toMail = bodyJson.toMail;
      console.log(`toMail ${toMail} topic = ${topic}`);
    } else {
      return new Response(null, { status: Status.BadRequest });
    }

    if (!topic || !args || !toMail || !isTemplateDictKey(topic)) {
      // 必须有 topic 和 args 参数
      return new Response(null, { status: Status.BadRequest });
    }

    const templateInstance = templateDict[topic];
    if (!templateInstance) {
      // 未找到对应的模板
      return new Response(null, { status: Status.NoContent });
    }
    console.log(`args = ${JSON.stringify(args)}`);
    if (!templateInstance.isArgsValid(Object.keys(args))) {
      // 参数不合法
      return new Response(null, { status: Status.BadRequest });
    }

    const { subject, html } = templateInstance.render(args);

    try {
      console.log('sendMail', html);
      await sendMail(toMail, subject, html);
    } catch (_e) {
      return new Response(null, { status: Status.InternalServerError });
    }

    return new Response(null, {
      status: Status.OK,
    });
  };
}
