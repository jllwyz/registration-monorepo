// templates/participant-notification.ts
import { templateDir } from '../consts.ts';
import { join } from '../deps.ts';
import { MailTemplate } from '../src/mail-template.ts';

export const participantNotification = new MailTemplate(
  await Deno.readTextFile(join(templateDir, 'participant-notification.tmpl')),
  {
    activityName: 'string',
    publisherName: 'string',
  },
  '活动参与提醒',
);

console.log(
  participantNotification.render({
    activityName: '社区第三届羽毛球比赛',
    publisherName: 'zhansan',
  }),
);
