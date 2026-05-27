// services/mailpit.adapter.ts
import fs from "fs/promises";
import path from "path";
import nodemailer from "nodemailer";
import { IMailerService, MailOptions } from "./interface";

export class MailpitAdapter implements IMailerService {
  private transporter: nodemailer.Transporter;

  constructor() {
    const host = process.env.MAILPIT_HOST || "localhost";
    const port = Number(process.env.MAILPIT_PORT) || 1025;

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: false, // Mailpit defaults to unencrypted local SMTP
      connectionTimeout: 5000,
    });
  }

  private async compileTemplate(templateName: string, bindings: Record<string, string | number>): Promise<string> {
    const filePath = path.join(process.cwd(), "lib/emails/templates", `${templateName}.html`);
    let htmlContent = await fs.readFile(filePath, "utf8");

    Object.entries(bindings).forEach(([key, value]) => {
      const escapedKey = key.replace(/[-\/\\^$*+?.()|[\]{}]/g, '\\$&');
      const regex = new RegExp(`{{${escapedKey}}}`, "g");
      htmlContent = htmlContent.replace(regex, String(value));
    });

    return htmlContent;
  }

  public async sendDynamicEmail(options: MailOptions): Promise<void> {
    try {
      const fromName = process.env.SMTP_FROM_NAME || "Masterhaul";
      const fromUser = process.env.SMTP_USER || "no-reply@masterhaul.site";
      const htmlOutput = await this.compileTemplate(options.templateName, options.bindings);

      const info = await this.transporter.sendMail({
        from: `"${fromName}" <${fromUser}>`,
        to: options.to,
        subject: options.subject,
        html: htmlOutput,
      });

      console.log(`[MAILPIT ADAPTER] Dispatched Message ID: ${info.messageId}`);
    } catch (err) {
      console.error(`[MAILPIT ADAPTER ERROR]`, err);
      throw err;
    }
  }
}