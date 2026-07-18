// services/production-smtp.adapter.ts
import fs from "fs/promises";
import path from "path";
import nodemailer from "nodemailer";
import { IMailerService, MailOptions } from "./interface";

export class ProductionSmtpAdapter implements IMailerService {
  private transporter: nodemailer.Transporter;

  constructor() {
    const host = process.env.SMTP_HOST;
    const port = Number(process.env.SMTP_PORT) || 587;
    const user = process.env.SMTP_USER;
    const pass = process.env.SMTP_PASS;

    if (!host || !user || !pass) {
      throw new Error("Production SMTP configurations are incomplete in environment variables.");
    }

    this.transporter = nodemailer.createTransport({
      host,
      port,
      secure: port === 465,
      auth: { user, pass },
      connectionTimeout: 20000,
      greetingTimeout: 20000,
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
      const fromName = process.env.SMTP_FROM_NAME || "Logistics Node";
      const fromUser = process.env.SMTP_FROM_EMAIL!;
      const htmlOutput = await this.compileTemplate(options.templateName, options.bindings);

      const info = await this.transporter.sendMail({
        from: `"${fromName}" <${fromUser}>`,
        to: options.to,
        subject: options.subject,
        html: htmlOutput,
      });

      console.log(`[PRODUCTION SMTP ADAPTER] Dispatched Message ID: ${info.messageId}`);
      console.log(info)
    } catch (err) {
      console.error(`[PRODUCTION SMTP ADAPTER ERROR]`, err);
      throw err;
    }
  }
}