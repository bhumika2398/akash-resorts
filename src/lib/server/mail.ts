// Email delivery. Server only.
import nodemailer from "nodemailer";
import { resort } from "@/data/resort";

export const mailReady = () =>
  Boolean(process.env.EMAIL_HOST && process.env.EMAIL_USER && process.env.EMAIL_PASS);

export async function sendMail(subject: string, text: string, replyTo?: string): Promise<boolean> {
  const { EMAIL_HOST, EMAIL_PORT, EMAIL_USER, EMAIL_PASS, EMAIL_FROM, EMAIL_TO } = process.env;
  try {
    const port = Number(EMAIL_PORT) || 587;
    const transport = nodemailer.createTransport({
      host: EMAIL_HOST,
      port,
      secure: port === 465,
      auth: { user: EMAIL_USER, pass: EMAIL_PASS },
    });
    await transport.sendMail({
      from: EMAIL_FROM || EMAIL_USER,
      to: EMAIL_TO || resort.email,
      replyTo: replyTo || undefined,
      subject: subject.replace(/[\r\n]+/g, " "),
      text,
    });
    return true;
  } catch (error) {
    console.error("Email failed:", error instanceof Error ? error.message : error);
    return false;
  }
}
