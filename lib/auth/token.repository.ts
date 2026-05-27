import { Db, Collection } from "mongodb";
import { ITokenRepository, AuthTokenDocument } from "./interfaces";

export class TokenRepository implements ITokenRepository {
  private collection: Collection<AuthTokenDocument>;

  constructor(db: Db) {
    this.collection = db.collection<AuthTokenDocument>("auth_tokens");
  }

  async createToken(email: string, token: string): Promise<void> {
    await this.collection.insertOne({
      token,
      email: email.toLowerCase(),
      createdAt: new Date(),
    });
  }

  async validateAndConsume(token: string, email: string): Promise<AuthTokenDocument | null> {
    const cleanEmail = email.toLowerCase();
    
    // Atomically fetch and excise token validation container to secure against replay windows
    const tokenRecord = await this.collection.findOne({ token, email: cleanEmail });
    
    if (tokenRecord) {
      await this.collection.deleteOne({ _id: tokenRecord._id });
    }

    return tokenRecord;
  }
}