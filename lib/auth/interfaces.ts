import { ObjectId } from "mongodb";

export interface UserDocument {
  _id?: ObjectId;
  email: string;
  status: "UNVERIFIED_HOLD" | "PROCESSING" | "VERIFIED_CLEAR";
  role: "OPERATOR" | "CLIENT" | "ADMIN";
  image: string | null; // For standard avatar tracking
  documentType?: "DRIVERS_LICENSE" | "NATIONAL_PASSPORT";
  identityVerification?: {
    frontImageUrl: string;
    backImageUrl: string | null;
    stagedAt: Date;
  };
  verifiedAt?: Date;
  createdAt: Date;
  updatedAt: Date;
}

export interface AuthTokenDocument {
  _id?: ObjectId;
  token: string;
  email: string;
  createdAt: Date;
}

export interface IUserRepository {
  findByEmail(email: string): Promise<UserDocument | null>;
  upsertUser(email: string): Promise<UserDocument>;
  updateProfileImage(email: string, imageBase64: string): Promise<any>;
  commitIdentityUrls(
    email: string, 
    documentType: UserDocument["documentType"], 
    frontUrl: string, 
    backUrl: string | null
  ): Promise<any>;
}

export interface ITokenRepository {
  createToken(email: string, token: string): Promise<void>;
  validateAndConsume(token: string, email: string): Promise<AuthTokenDocument | null>;
}