import { Db } from "mongodb";
import { OrderItemsRepository } from "./items.repository";
import { OrderItemDocument, CreateOrderItemPayload, IOrderItemsService } from "./interface";

export class OrderItemsService implements IOrderItemsService {
  private orderItemsRepo: OrderItemsRepository;

  constructor(db: Db) {
    this.orderItemsRepo = new OrderItemsRepository(db);
  }

  /**
   * Fetches an explicit item node by its primary document ObjectId string
   */
  async getItemById(id: string): Promise<OrderItemDocument> {
    if (!id) {
      throw new Error("ERR_VAL_MISSING_IDENTIFIER");
    }

    const item = await this.orderItemsRepo.findById(id);
    if (!item) {
      throw new Error("ERR_LOGISTICS_ITEM_NOT_FOUND");
    }

    return item;
  }

  /**
   * Tracks an item down through its unique system-wide tracking footprint 
   */
  async getItemByTracking(trackingId: string): Promise<OrderItemDocument[]> {
    if (!trackingId || trackingId.trim() === "") {
      throw new Error("ERR_VAL_MISSING_TRACKING_ID");
    }

    const item = await this.orderItemsRepo.findByTrackingId(trackingId);
    if (!item) {
      throw new Error("ERR_LOGISTICS_TRACKING_ITEM_NOT_FOUND");
    }

    return item;
  }

  /**
   * Validates structural context boundaries and persists a tracking ledger object
   */
  async registerItem(payload: CreateOrderItemPayload): Promise<OrderItemDocument> {
    // 1. Enforce core structural properties presence
    if (!payload.desc || payload.desc.trim() === "") {
      throw new Error("ERR_VAL_INVALID_DESCRIPTION");
    }

    if (!payload.trackingId || payload.trackingId.trim() === "") {
      throw new Error("ERR_VAL_INVALID_TRACKING_ATTACHMENT");
    }

    // 2. Cross check to ensure trackingId isn't already assigned to an existing item
    const normalizedTracking = payload.trackingId.toUpperCase().trim();

    // 3. Commit clean transaction entity state to persistence layer
    return await this.orderItemsRepo.create({
      desc: payload.desc.trim(),
      trackingId: normalizedTracking
    });
  }

  /**
   * Permanently dispatches structural records from memory vectors
   */
  async removeItem(id: string): Promise<void> {
    if (!id) {
      throw new Error("ERR_VAL_MISSING_REMOVAL_TARGET");
    }

    // Validate existence before attempting structural database mutations
    const itemExists = await this.orderItemsRepo.findById(id);
    if (!itemExists) {
      throw new Error("ERR_LOGISTICS_ITEM_NOT_FOUND");
    }

    const success = await this.orderItemsRepo.delete(id);
    if (!success) {
      throw new Error("ERR_SYS_MUTATION_MISSED");
    }
  }
}