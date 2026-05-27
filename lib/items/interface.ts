import { ObjectId } from "mongodb";

export interface OrderItem {
  _id?: ObjectId;
  desc: string;
  trackingId: string;
  createdAt?: Date;
  updatedAt?: Date;
}

// Separate document representation for explicit typing inside the repo
export type OrderItemDocument = Required<OrderItem>;

export interface IOrderItemsRepository {
  findById(id: string): Promise<OrderItemDocument | null>;
  findByTrackingId(trackingId: string): Promise<OrderItemDocument[]>;
  create(data: Omit<OrderItem, "_id" | "createdAt" | "updatedAt">): Promise<OrderItemDocument>;
  delete(id: string): Promise<boolean>;
}

export interface CreateOrderItemPayload {
  desc: string;
  trackingId: string;
}

export interface IOrderItemsService {
  getItemById(id: string): Promise<OrderItemDocument>;
  getItemByTracking(trackingId: string): Promise<OrderItemDocument[]>;
  registerItem(payload: CreateOrderItemPayload): Promise<OrderItemDocument>;
  removeItem(id: string): Promise<void>;
}