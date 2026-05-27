import { randomBytes } from "crypto";
import { IUserRepository, ITokenRepository, UserDocument } from "./interfaces";

export class AuthService {
  constructor(
    private userRepo: IUserRepository,
    private tokenRepo: ITokenRepository
  ) {}

  /**
   * Initializes identity sequences by registering security token strings
   */
  async generateMagicLinkPipeline(email: string, baseUrl: string): Promise<string> {
    const cleanEmail = email.trim().toLowerCase();
    const token = randomBytes(32).toString("hex");

    // Persist single-use handshake validation parameters inside token repository
    await this.tokenRepo.createToken(cleanEmail, token);

    // Formulate target return string matrix
    return `${baseUrl}/api/auth/callback?token=${token}&email=${encodeURIComponent(cleanEmail)}`;
  }

  /**
   * Asserts validity of callback signatures and handles zero-friction profile mapping
   */
  async processCallbackHandshake(token: string, email: string): Promise<UserDocument> {
    const cleanEmail = email.trim().toLowerCase();

    // 1. Consume token boundary matrix instantly
    const validToken = await this.tokenRepo.validateAndConsume(token, cleanEmail);
    if (!validToken) {
      throw new Error("TOKEN_EXPIRED_OR_INVALID");
    }

    // 2. Zero-Friction: Intelligently assert ledger placement regardless of historic existence
    return await this.userRepo.upsertUser(cleanEmail);
  }
}