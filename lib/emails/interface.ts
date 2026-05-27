// types/mailer.interface.ts
export interface MailOptions {
  to: string;
  subject: string;
  templateName: string;
  bindings: Record<string, string | number>;
}

export interface IMailerService {
  sendDynamicEmail(options: MailOptions): Promise<void>;
}