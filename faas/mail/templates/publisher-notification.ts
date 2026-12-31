// templates/publisher-notification.ts
import { templateDir } from '../consts.ts';
import { join } from '../deps.ts';
import { MailTemplate } from '../src/mail-template.ts';

export const publisherNotification = new MailTemplate(
  await Deno.readTextFile(join(templateDir, 'publisher-notification.tmpl')),
  {
    publisherName: 'string',
    activityName: 'string',
    participantCount: 'string',
  },
  '活动结束通知',
);

console.log(
  publisherNotification.render({
    publisherName: 'zhansan',
    activityName: '社区第三届羽毛球比赛',
    participantCount: '32',
  }),
);
