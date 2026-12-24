/** What the running site has been given to work with. */
export const mailReady = () => Boolean(process.env.SMTP_URL && process.env.MAIL_FROM);
