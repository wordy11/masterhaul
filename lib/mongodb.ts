import { MongoClient, Db } from "mongodb";

const MONGODB_URI = process.env.MONGODB_URI;
const MONGODB_DB = process.env.MONGODB_DB || "masterhaul_db";

if (!MONGODB_URI) {
  throw new Error("CRITICAL CONFIGURATION ERROR: System variable MONGODB_URI is undefined.");
}

let cachedClient: MongoClient | null = null;
let cachedDb: Db | null = null;

export async function connectToDatabase(): Promise<{ client: MongoClient; db: Db }> {
  if (cachedClient && cachedDb) {
    return { client: cachedClient, db: cachedDb };
  }

  const client = new MongoClient(MONGODB_URI!);
  await client.connect();
  const db = client.db(MONGODB_DB);

  // Enforce structural index constraints at the database boundary
  await db.collection("users").createIndex({ email: 1 }, { unique: true });
  await db.collection("auth_tokens").createIndex({ token: 1 }, { unique: true });
  
  // Enforce Automated 15-Minute Structural Self-Destruct Lifecycle
  await db.collection("auth_tokens").createIndex(
    { createdAt: 1 },
    { expireAfterSeconds: 900 }
  );

  cachedClient = client;
  cachedDb = db;

  return { client, db };
}