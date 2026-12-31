// faas/mail/src/template-dict.ts
import {
  cancelNotification,
  verificationCode,
  participantNotification,
  publisherNotification,
} from '../templates/mod.ts';

export const templateDict = {
  cancelNotification,
  verificationCode,
  participantNotification,
  publisherNotification,
};
// TODO.
export const isTemplateDictKey = (key: string): key is keyof typeof templateDict => {
  return key in templateDict;
};
