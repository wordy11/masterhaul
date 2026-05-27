import { Db } from "mongodb";
import { UserRepository } from "./user.repository";

export class UserService {
  private userRepo: UserRepository;

  constructor(db: Db) {
    this.userRepo = new UserRepository(db);
  }

  async resolveIdentityFromEnvelope(sessionCookie: string | undefined) {
    if (!sessionCookie || !sessionCookie.startsWith("mh_jwt_envelope_")) {
      throw new Error("ERR_AUTH_INVALID_SESSION");
    }

    const base64Email = sessionCookie.replace("mh_jwt_envelope_", "");
    const email = Buffer.from(base64Email, "base64").toString("utf-8");
    
    const user = await this.userRepo.findByEmail(email);
    if (!user) {
      throw new Error("ERR_AUTH_IDENTITY_ABSENT");
    }

    return user;
  }

  async modifyOperatorDisplayPicture(sessionCookie: string | undefined, imageBase64: string) {
    // 1. Resolve identity context
    const user = await this.resolveIdentityFromEnvelope(sessionCookie);

    // 2. Validate payload size or standard dimensions if necessary
    if (!imageBase64.startsWith("data:image/")) {
      throw new Error("ERR_VAL_INVALID_IMAGE_MATRIX");
    }

    // 3. Mutate storage engine record
    const result = await this.userRepo.updateProfileImage(user.email, imageBase64);
    if (result.matchedCount === 0) {
      throw new Error("ERR_SYS_MUTATION_MISSED");
    }

    return { success: true, email: user.email };
  }

  async commitIdentityPayloads(
    sessionCookie: string | undefined,
    documentType: "DRIVERS_LICENSE" | "NATIONAL_PASSPORT" | undefined,
    frontBase64: string,
    backBase64: string | null
  ) {
    // 1. Resolve identity security context from active session wrapper
    const user = await this.resolveIdentityFromEnvelope(sessionCookie);

    if (!documentType) {
      throw new Error("ERR_INVALID_DOCUMENT_TYPE");
    }

    // Passports only require primary bio page records; sanitize reverse slot
    let finalizedBackBuffer = documentType === "DRIVERS_LICENSE" ? backBase64 : null;

    // 2. Mutate storage engine record with raw base64 document frames
    const result = await this.userRepo.commitIdentityUrls(
      user.email, 
      documentType, 
      frontBase64, 
      finalizedBackBuffer
    );
    
    if (result.matchedCount === 0) {
      throw new Error("ERR_SYS_MUTATION_MISSED");
    }

    return { success: true, email: user.email };
  }
}