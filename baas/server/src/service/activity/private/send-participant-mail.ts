// baas/server/src/service/activity/private/send-participant-mail.ts
export async function sendParticipantMail(
  toMail: string,
  activityName: string | undefined,
  time: string | undefined,
  location: string | undefined,
  publisherName: string | undefined,
): Promise<void> {
  await fetch('http://localhost:7001/api/v1/mail/send', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      toMail,
      topic: 'participantNotification',
      args: { activityName, time, location, publisherName },
    }),
  });
}
