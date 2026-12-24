import nodemailer, { type Transporter } from 'nodemailer';
import { mailReady } from '@/lib/settings';

export interface Mail {
  to: string;
  subject: string;
  html: string;
  text: string;
  headers?: Record<string, string>;
}

export { mailReady };

let transport: Transporter | undefined;
/** Any SMTP server: `smtp://127.0.0.1:2525` for a local relay, `smtps://resend:<key>@smtp.resend.com` for Resend. */
export async function sendMail(mail: Mail) {
  if (!mailReady()) throw new Error('el correo no está configurado');
  transport ??= nodemailer.createTransport(process.env.SMTP_URL);
  await transport.sendMail({ from: process.env.MAIL_FROM, ...mail });
}
