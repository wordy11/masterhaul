import { ObjectId } from "mongodb";

export interface ServiceDocument {
  _id?: ObjectId;
  tag: String;
  title: String;
  ratePerKg: number;
  ratePerKm: number;
  createdAt: Date;
  updatedAt: Date;
}

export interface IServicesRepository {
  findById(id: string): Promise<ServiceDocument | null>;
  list(): Promise<ServiceDocument[]>;
  // get(id:string): Promise<ServiceDocument>;
  create(data: ServiceDocument): Promise<ServiceDocument>;
  update(data: ServiceDocument): Promise<ServiceDocument>;
}