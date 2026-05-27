import { Db } from "mongodb";
import { HubsRepository } from "./hubs.repository";
import { HubDocument, CoordinateVector } from "./interfaces";

export class HubService {
  private hubsRepo: HubsRepository;

  constructor(db: Db) {
    this.hubsRepo = new HubsRepository(db);
  }

  async getAllHubs(sessionCookie: string | undefined): Promise<HubDocument[]> {
    // await this.resolveIdentityFromEnvelope(sessionCookie);
    // await this.hubsRepo.seedRegistry();
    return await this.hubsRepo.list();
  }

  // Add this method definition inside your HubService class

  async getHubsByContinent(sessionCookie: string | undefined, continent: string): Promise<HubDocument[]> {
    // 1. Resolve identity and security context
    // await this.resolveIdentityFromEnvelope(sessionCookie);

    // 2. Validate input matrix parameter
    if (!continent || continent.trim() === "") {
        throw new Error("ERR_VAL_INVALID_CONTINENT");
    }

    // 3. Return collection subarray
    return await this.hubsRepo.findByContinent(continent.trim());
  }

  async getHubById(sessionCookie: string | undefined, hubId: string): Promise<HubDocument> {
    // await this.resolveIdentityFromEnvelope(sessionCookie);
    
    const hub = await this.hubsRepo.findById(hubId);
    if (!hub) {
      throw new Error("ERR_SYS_DOCUMENT_ABSENT");
    }
    
    return hub;
  }

  async createNewHub(
    sessionCookie: string | undefined, 
    payload: { code: string; name: string; country: string; continent: string; mapCordinates: CoordinateVector }
  ): Promise<HubDocument> {
    // await this.resolveIdentityFromEnvelope(sessionCookie);

    // Business Logic Sanitization Gates
    if (!payload.code || payload.code.trim().length < 2) throw new Error("ERR_VAL_INVALID_CODE");
    if (!payload.name || payload.name.trim() === "") throw new Error("ERR_VAL_INVALID_NAME");
    if (!payload.mapCordinates || payload.mapCordinates.lat === undefined || payload.mapCordinates.lng === undefined) {
      throw new Error("ERR_VAL_INVALID_COORDINATES");
    }

    return await this.hubsRepo.create({
      code: payload.code.toUpperCase().trim(),
      name: payload.name.trim(),
      country: payload.country.trim(),
      continent: payload.continent.trim(),
      mapCordinates: payload.mapCordinates,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  async modifyHub(
    sessionCookie: string | undefined,
    hubId: string,
    payload: Partial<Omit<HubDocument, "_id" | "createdAt" | "updatedAt">>
  ): Promise<HubDocument> {
    // await this.resolveIdentityFromEnvelope(sessionCookie);

    const activeHub = await this.hubsRepo.findById(hubId);
    if (!activeHub) {
      throw new Error("ERR_SYS_MUTATION_MISSED");
    }

    if (payload.code !== undefined && payload.code.trim().length < 2) {
      throw new Error("ERR_VAL_INVALID_CODE");
    }

    const updatedDocument: HubDocument = {
      ...activeHub,
      ...payload,
      code: payload.code ? payload.code.toUpperCase().trim() : activeHub.code,
      updatedAt: new Date(),
    };

    return await this.hubsRepo.update(updatedDocument);
  }
}