import { Db, Collection, ObjectId } from "mongodb";
import { HubDocument, IhubsRepository } from "./interfaces"; // Adjust this path as needed

// Shared inline registry structured dynamically from your raw mock inputs
const GLOBAL_HUBS_REGISTRY = [
  // --- NORTH AMERICA ---
  { id: "na-usa-01", code: "HUB-NYC", name: "New York Logistics Node", country: "United States", continent: "North America", mapCoords: { x: 25, y: 32, lat: 40.7128, lng: -74.0060 } },
  { id: "na-usa-02", code: "HUB-LAX", name: "Los Angeles Secure Base", country: "United States", continent: "North America", mapCoords: { x: 12, y: 38, lat: 34.0522, lng: -118.2437 } },
  { id: "na-usa-03", code: "HUB-CHI", name: "Chicago Grid Core", country: "United States", continent: "North America", mapCoords: { x: 20, y: 33, lat: 41.8781, lng: -87.6298 } },
  { id: "na-can-01", code: "HUB-YTO", name: "Toronto Monolith", country: "Canada", continent: "North America", mapCoords: { x: 24, y: 28, lat: 43.6532, lng: -79.3832 } },
  { id: "na-can-02", code: "HUB-YVR", name: "Vancouver Edge Vault", country: "Canada", continent: "North America", mapCoords: { x: 11, y: 27, lat: 49.2827, lng: -123.1207 } },
  { id: "na-mex-01", code: "HUB-MEX", name: "Mexico City Delta", country: "Mexico", continent: "North America", mapCoords: { x: 18, y: 48, lat: 19.4326, lng: -99.1332 } },

  // --- SOUTH AMERICA ---
  { id: "sa-bra-01", code: "HUB-SAO", name: "São Paulo Delta Array", country: "Brazil", continent: "South America", mapCoords: { x: 34, y: 72, lat: -23.5505, lng: -46.6333 } },
  { id: "sa-bra-02", code: "HUB-RIO", name: "Rio de Janeiro Coastal Terminal", country: "Brazil", continent: "South America", mapCoords: { x: 36, y: 71, lat: -22.9068, lng: -43.1729 } },
  { id: "sa-col-01", code: "HUB-BOG", name: "Bogotá Transit Vector", country: "Colombia", continent: "South America", mapCoords: { x: 22, y: 58, lat: 4.7110, lng: -74.0721 } },
  { id: "sa-arg-01", code: "HUB-BUE", name: "Buenos Aires Southern Gate", country: "Argentina", continent: "South America", mapCoords: { x: 31, y: 82, lat: -34.6037, lng: -58.3816 } },

  // --- EUROPE ---
  { id: "eu-gbr-01", code: "HUB-LON", name: "London Terminal Hub", country: "United Kingdom", continent: "Europe", mapCoords: { x: 48, y: 24, lat: 51.5074, lng: -0.1278 } },
  { id: "eu-deu-01", code: "HUB-FRA", name: "Frankfurt Deep Vault", country: "Germany", continent: "Europe", mapCoords: { x: 53, y: 26, lat: 50.1109, lng: 8.6821 } },
  { id: "eu-deu-02", code: "HUB-BER", name: "Berlin Security Array", country: "Germany", continent: "Europe", mapCoords: { x: 54, y: 24, lat: 52.5200, lng: 13.4050 } },
  { id: "eu-fra-01", code: "HUB-CDG", name: "Paris Citadel Node", country: "France", continent: "Europe", mapCoords: { x: 50, y: 27, lat: 48.8566, lng: 2.3522 } },
  { id: "eu-nld-01", code: "HUB-AMS", name: "Amsterdam Matrix Terminal", country: "Netherlands", continent: "Europe", mapCoords: { x: 51, y: 25, lat: 52.3676, lng: 4.9041 } },

  // --- AFRICA ---
  { id: "af-nga-01", code: "HUB-LOS", name: "Lagos Distribution Node", country: "Nigeria", continent: "Africa", mapCoords: { x: 47, y: 54, lat: 6.5244, lng: 3.3792 } },
  { id: "af-nga-02", code: "HUB-ABV", name: "Abuja Command Vault", country: "Nigeria", continent: "Africa", mapCoords: { x: 48, y: 52, lat: 9.0765, lng: 7.3986 } },
  { id: "af-zaf-01", code: "HUB-CPT", name: "Cape Town Border Sector", country: "South Africa", continent: "Africa", mapCoords: { x: 55, y: 78, lat: -33.9249, lng: 18.4241 } },
  { id: "af-zaf-02", code: "HUB-JNB", name: "Johannesburg Inner Core", country: "South Africa", continent: "Africa", mapCoords: { x: 57, y: 75, lat: -26.2041, lng: 28.0473 } },
  { id: "af-egy-01", code: "HUB-CAI", name: "Cairo Nile Redoubt", country: "Egypt", continent: "Africa", mapCoords: { x: 58, y: 40, lat: 30.0444, lng: 31.2357 } },
  { id: "af-ken-01", code: "HUB-NBO", name: "Nairobi Rift Terminal", country: "Kenya", continent: "Africa", mapCoords: { x: 60, y: 59, lat: -1.2921, lng: 36.8219 } },

  // --- ASIA ---
  { id: "as-jpn-01", code: "HUB-TOK", name: "Tokyo Delta Terminal", country: "Japan", continent: "Asia", mapCoords: { x: 86, y: 34, lat: 35.6762, lng: 139.6503 } },
  { id: "as-jpn-02", code: "HUB-OSA", name: "Osaka Secondary Matrix", country: "Japan", continent: "Asia", mapCoords: { x: 84, y: 36, lat: 34.6937, lng: 135.5023 } },
  { id: "as-sgp-01", code: "HUB-SIN", name: "Singapore Maritime Vault", country: "Singapore", continent: "Asia", mapCoords: { x: 76, y: 56, lat: 1.3521, lng: 103.8198 } },
  { id: "as-chn-01", code: "HUB-PVG", name: "Shanghai Core Array", country: "China", continent: "Asia", mapCoords: { x: 81, y: 39, lat: 31.2304, lng: 121.4737 } },
  { id: "as-chn-02", code: "HUB-PEK", name: "Beijing North Fortress", country: "China", continent: "Asia", mapCoords: { x: 80, y: 32, lat: 39.9042, lng: 116.4074 } },
  { id: "as-ind-01", code: "HUB-BOM", name: "Mumbai Transit Sector", country: "India", continent: "Asia", mapCoords: { x: 69, y: 47, lat: 19.0760, lng: 72.8777 } },
  { id: "as-ind-02", code: "HUB-DEL", name: "Delhi Perimeter Post", country: "India", continent: "Asia", mapCoords: { x: 70, y: 43, lat: 28.6139, lng: 77.2090 } },

  // --- OCEANIA ---
  { id: "oc-aus-01", code: "HUB-SYD", name: "Sydney Perimeter Post", country: "Australia", continent: "Oceania", mapCoords: { x: 90, y: 84, lat: -33.8688, lng: 151.2093 } },
  { id: "oc-aus-02", code: "HUB-MEL", name: "Melbourne Southern Deck", country: "Australia", continent: "Oceania", mapCoords: { x: 88, y: 87, lat: -37.8136, lng: 144.9631 } },
  { id: "oc-nzl-01", code: "HUB-AKL", name: "Auckland Transit Node", country: "New Zealand", continent: "Oceania", mapCoords: { x: 96, y: 88, lat: -36.8485, lng: 174.7633 } }
];

export class HubsRepository implements IhubsRepository {
  private collection: Collection<HubDocument>;

  constructor(db: Db) {
    this.collection = db.collection<HubDocument>("hubs");
  }

  /**
   * Idempotent Seeding Engine
   * Iterates through the global registry configuration context, parses coordinates into structural
   * 'mapCordinates', and cleanly writes or adjusts records while preventing duplication vectors.
   */
  async seedRegistry(): Promise<{ inserted: number; updated: number }> {
    const now = new Date();
    let inserted = 0;
    let updated = 0;

    for (const rawHub of GLOBAL_HUBS_REGISTRY) {
      const mappedDoc: Omit<HubDocument, "_id" | "createdAt" | "updatedAt"> = {
        code: rawHub.code,
        name: rawHub.name,
        country: rawHub.country,
        continent: rawHub.continent,
        mapCordinates: {
          x: rawHub.mapCoords.x,
          y: rawHub.mapCoords.y,
          lat: rawHub.mapCoords.lat,
          lng: rawHub.mapCoords.lng,
        }
      };

      const result = await this.collection.updateOne(
        { code: rawHub.code.trim() },
        {
          $set: {
            ...mappedDoc,
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          }
        },
        { upsert: true }
      );

      if (result.upsertedCount > 0) {
        inserted++;
      } else if (result.matchedCount > 0) {
        updated++;
      }
    }

    return { inserted, updated };
  }

  async findByContinent(continentName: string): Promise<HubDocument[]> {
  return await this.collection.find({
    continent: { 
      $regex: `^${continentName}$`, 
      $options: "i" 
    }
  }).toArray();
}

  async findById(id: string): Promise<HubDocument | null> {
    try {
      return await this.collection.findOne({ _id: new ObjectId(id) });
    } catch (error) {
      return null;
    }
  }

  async list(): Promise<HubDocument[]> {
    return await this.collection.find({}).toArray();
  }

  async create(data: Omit<HubDocument, "_id">): Promise<HubDocument> {
    const now = new Date();
    const docToInsert = {
      ...data,
      createdAt: now,
      updatedAt: now,
    };

    const result = await this.collection.insertOne(docToInsert as HubDocument);
    
    return {
      _id: result.insertedId,
      ...docToInsert,
    } as HubDocument;
  }

  async update(data: HubDocument): Promise<HubDocument> {
    if (!data._id) {
      throw new Error("Cannot update a hub document without an _id.");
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
      { returnDocument: "after" }
    );

    if (!result) {
      throw new Error(`Hub with ID ${_id} not found or update failed.`);
    }

    return result;
  }
}