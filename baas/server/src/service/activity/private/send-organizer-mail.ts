// baas/server/src/service/activity/private/send-organizer-mail.ts
export async function sendOrganizerMail(
  toMail: string,
  activityName: string | undefined,
  time: string | undefined,
  number: string | undefined,
): Promise<void> {
  await fetch('http://localhost:7001/api/v1/mail/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      toMail,
      topic: 'publisherNotification', // participant-notification，cancel-notification
      args: { activityName, time, number },
    }),
  });
}
