
import { BrevoClient } from "@getbrevo/brevo";

import { env } from "../config/environment";

const brevo = new BrevoClient({
  apiKey: env.BREVO_API_KEY,
});

interface SendEmailOptions {
  to: string;
  subject: string;
  htmlContent: string;
  textContent?: string;
}

export const sendEmail = async ({
  to,
  subject,
  htmlContent,
  textContent,
}: SendEmailOptions): Promise<void> => {
  await brevo.transactionalEmails.sendTransacEmail({
    sender: {
      name: env.BREVO_SENDER_NAME,
      email: env.BREVO_SENDER_EMAIL,
    },
    to: [{ email: to }],
    subject,
    htmlContent,
    ...(textContent ? { textContent } : {}),
  });
};
