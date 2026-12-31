// templates/publisher-notification.ts
import { templateDir } from '../consts.ts';
import { join } from '../deps.ts';
import { MailTemplate } from '../src/mail-template.ts';

export const publisherNotification = new MailTemplate(
  await Deno.readTextFile(join(templateDir, 'publisher-notification.tmpl')),
  {
    time: 'string',
    activityName: 'string',
    number: 'string',
  },
  '活动结束通知',
);
