// services/mailer.factory.ts
import { IMailerService } from "./interface";
import { MailpitAdapter } from "./mailpit.adapter";
import { ProductionSmtpAdapter } from "./production-smtp.adapter";

export class MailerFactory {
  private static instance: IMailerService | null = null;

  public static getMailer(): IMailerService {
    if (!this.instance) {
      // Determine runtime context using a clear flag
      const isLocalTesting = process.env.NODE_ENV === "development" || process.env.USE_MAILPIT === "true";

      if (isLocalTesting) {
        console.log("[MAIL INITIALIZATION] Bootstrapping Mailpit Adapter for local development.");
        this.instance = new MailpitAdapter();
      } else {
        console.log("[MAIL INITIALIZATION] Bootstrapping Production SMTP Adapter system pipeline.");
        this.instance = new ProductionSmtpAdapter();
      }
    }
    return this.instance;
  }
}