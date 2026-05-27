import { Db, Collection, ObjectId } from "mongodb";
import { ServiceDocument, IServicesRepository } from "./interfaces"; // Adjust this path to your actual interfaces file

export class ServicesRepository implements IServicesRepository {
  private collection: Collection<ServiceDocument>;

  constructor(db: Db) {
    this.collection = db.collection<ServiceDocument>("services");
  }

  async findById(id: string): Promise<ServiceDocument | null> {
    return await this.collection.findOne({ _id: new ObjectId(id) });
  }

  async list(): Promise<ServiceDocument[]> {
    return await this.collection.find({}).toArray();
  }

  async create(data: Omit<ServiceDocument, "_id">): Promise<ServiceDocument> {
    const now = new Date();
    const docToInsert = {
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection.insertOne(docToInsert as ServiceDocument);
    
    return {
      _id: result.insertedId,
      ...docToInsert,
    } as ServiceDocument;
  }

  async update(data: ServiceDocument): Promise<ServiceDocument> {
    if (!data._id) {
      throw new Error("Cannot update a service document without an _id.");
    }

    const { _id, createdAt, ...fieldsToUpdate } = data;
    const now = new Date();

    const result = await this.collection.findOneAndUpdate(
      { _id: new ObjectId(_id) },
      {
        $set: {
          ...fieldsToUpdate,
          updatedAt: now,
        },
      },
      { returnDocument: "after" } // Returns the modified document immediately
    );

    if (!result) {
      throw new Error(`Service with ID ${_id} not found or update failed.`);
    }

    return result;
  }
}