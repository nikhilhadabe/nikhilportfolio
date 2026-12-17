import { MongoClient, Db } from "mongodb";

const globalForMongo = globalThis as unknown as {
  _mongoClientPromise?: Promise<MongoClient>;
};

export async function getDb(): Promise<Db | null> {
  const uri = process.env.MONGODB_URI;
  if (!uri || uri.includes("localhost")) return null;

  try {
    if (!globalForMongo._mongoClientPromise) {
      const client = new MongoClient(uri, {
        serverSelectionTimeoutMS: 5000,
      });
      globalForMongo._mongoClientPromise = client.connect();
    }
    const client = await globalForMongo._mongoClientPromise;
    return client.db("portfolio");
  } catch (err) {
    console.error("MongoDB connection error:", err);
    globalForMongo._mongoClientPromise = undefined;
    return null;
  }
}

export async function getListOrSeed<T extends Record<string, any>>(
  collectionName: string,
  seedData: T[]
): Promise<T[]> {
  const db = await getDb();
  if (!db) return seedData;
  try {
    const col = db.collection(collectionName);
    const count = await col.countDocuments();
    if (count === 0 && seedData.length > 0) {
      await col.insertMany(seedData.map((d) => ({ ...d })));
    }
    return (await col.find({}, { projection: { _id: 0 } }).toArray()) as unknown as T[];
  } catch (err) {
    console.error(`MongoDB read error (${collectionName}):`, err);
    return seedData;
  }
}

export async function getSingletonOrSeed<T extends Record<string, any>>(
  collectionName: string,
  key: string,
  seedData: T
): Promise<T> {
  const db = await getDb();
  if (!db) return seedData;
  try {
    const col = db.collection(collectionName);
    const doc = await col.findOne({ _key: key }, { projection: { _id: 0, _key: 0 } });
    if (!doc) {
      await col.updateOne({ _key: key }, { $set: { _key: key, ...seedData } }, { upsert: true });
      return seedData;
    }
    return doc as unknown as T;
  } catch (err) {
    console.error(`MongoDB singleton read error (${collectionName}):`, err);
    return seedData;
  }
}

export async function upsertSingleton<T extends Record<string, any>>(
  collectionName: string,
  key: string,
  patch: Partial<T>,
  seedData: T
): Promise<T> {
  const current = await getSingletonOrSeed(collectionName, key, seedData);
  const next = { ...current, ...patch };
  const db = await getDb();
  if (db) {
    await db
      .collection(collectionName)
      .updateOne({ _key: key }, { $set: { _key: key, ...next } }, { upsert: true });
  }
  return next;
}
