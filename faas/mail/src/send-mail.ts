// faas/mail/src/send-mail.ts
import nodemailer from 'nodemailer';

const EMAIL = Deno.env.get('SMTP_MAIL');
const TOKEN = Deno.env.get('SMTP_TOKEN');

export async function sendMail(toMail: string, subject: string, html: string) {
  const transporter = nodemailer.createTransport({
    host: 'smtp.163.com',
    port: 465,
    secure: true, // 465 端口使用 SSL
    auth: {
      user: EMAIL,
      pass: TOKEN,
    },
  });

  await transporter.sendMail({
    from: 'Monorepo 实战 <jialuzhang0805@163.com>',
    to: toMail,
    subject: subject,
    html: html.replaceAll('\n', ''),
  });
}
