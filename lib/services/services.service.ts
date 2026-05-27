import { Db } from "mongodb";
import { ServicesRepository } from "./services.repository"; // Adjust paths as needed
import { ServiceDocument } from "./interfaces";

export class ServiceService {
  private servicesRepo: ServicesRepository;

  constructor(db: Db) {
    this.servicesRepo = new ServicesRepository(db);
  }

  async getAllServices(sessionCookie: string | undefined): Promise<ServiceDocument[]> {
    // 2. Fetch records
    return await this.servicesRepo.list();
  }

  async getService(id: string): Promise<ServiceDocument | null> {
    // 2. Fetch records
    return await this.servicesRepo.findById(id);
  }

  async createNewService(
    sessionCookie: string | undefined, 
    payload: { title: string; ratePerKg: number; ratePerKm: number, tag: string }
  ): Promise<ServiceDocument> {
    // 2. Basic payload validations
    if (!payload.title || payload.title.trim() === "") {
      throw new Error("ERR_VAL_INVALID_TITLE");
    }
    if (payload.ratePerKg < 0 || payload.ratePerKm < 0) {
      throw new Error("ERR_VAL_NEGATIVE_RATES");
    }

    // 3. Mutate storage engine record
    return await this.servicesRepo.create({
      title: payload.title,
      tag: payload.tag,
      ratePerKg: payload.ratePerKg,
      ratePerKm: payload.ratePerKm,
      createdAt: new Date(),
      updatedAt: new Date(),
    });
  }

  async modifyService(
    sessionCookie: string | undefined,
    serviceId: string,
    payload: Partial<Omit<ServiceDocument, "_id" | "createdAt" | "updatedAt">>
  ): Promise<ServiceDocument> {
    // 2. Fetch active document state to update
    const activeService = await this.servicesRepo.findById(serviceId);
    if (!activeService) {
      throw new Error("ERR_SYS_MUTATION_MISSED");
    }

    // 3. Prevent structural calculation corruption
    if (payload.ratePerKg !== undefined && payload.ratePerKg < 0) {
      throw new Error("ERR_VAL_NEGATIVE_RATES");
    }
    if (payload.ratePerKm !== undefined && payload.ratePerKm < 0) {
      throw new Error("ERR_VAL_NEGATIVE_RATES");
    }

    // 4. Merge modifications into document entity
    const updatedDocument: ServiceDocument = {
      ...activeService,
      ...payload,
      updatedAt: new Date(),
    };

    return await this.servicesRepo.update(updatedDocument);
  }
}