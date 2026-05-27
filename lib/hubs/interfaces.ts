import { ObjectId } from "mongodb";

export interface CoordinateVector {
    x: number;
    y: number;
    lat: number;
    lng: number;
}

export interface HubDocument {
  _id?: ObjectId;
  code: string;
  name: string;
  country: string;
  continent: string;
  mapCordinates: CoordinateVector;
  createdAt: Date;
  updatedAt: Date;
}

export interface IhubsRepository {
  findById(id: string): Promise<HubDocument | null>;
  list(): Promise<HubDocument[]>;
  // get(id:string): Promise<ServiceDocument>;
  create(data: HubDocument): Promise<HubDocument>;
  update(data: HubDocument): Promise<HubDocument>;
  findByContinent(continentName: string): Promise<HubDocument[]>;
}

