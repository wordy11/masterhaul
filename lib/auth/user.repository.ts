import { Db, Collection, UpdateResult } from "mongodb";
import { IUserRepository, UserDocument } from "./interfaces";

export class UserRepository implements IUserRepository {
  private collection: Collection<UserDocument>;

  constructor(db: Db) {
    this.collection = db.collection<UserDocument>("users");
  }

  async findByEmail(email: string): Promise<UserDocument | null> {
    return await this.collection.findOne({ email: email.toLowerCase() });
  }

  async upsertUser(email: string): Promise<UserDocument> {
    const cleanEmail = email.toLowerCase();
    const now = new Date();

    // Intelligent Upsertion: create only if absent, always returning target record context
    await this.collection.updateOne(
      { email: cleanEmail },
      {
        $setOnInsert: {
          email: cleanEmail,
          status: "UNVERIFIED_HOLD",
          role: "CLIENT",
          createdAt: now,
          updatedAt: now,
        },
      },
      { upsert: true }
    );

    const user = await this.findByEmail(cleanEmail);
    if (!user) throw new Error("Database transaction generation fault.");
    return user;
  }

  async updateProfileImage(email: string, imageBase64: string): Promise<UpdateResult<UserDocument>> {
    return await this.collection.updateOne(
      { email },
      { 
        $set: { 
          image: imageBase64, 
          updatedAt: new Date() 
        } 
      }
    );
  }

  async commitIdentityUrls(
    email: string,
    documentType: UserDocument["documentType"],
    frontUrl: string,
    backUrl: string | null
  ): Promise<UpdateResult<UserDocument>> {
    return await this.collection.updateOne(
      { email },
      { 
        $set: { 
          documentType, 
          identityVerification: { 
            frontImageUrl: frontUrl, 
            backImageUrl: backUrl, 
            stagedAt: new Date() 
          }, 
          updatedAt: new Date()
        } 
      }
    );
  }
}