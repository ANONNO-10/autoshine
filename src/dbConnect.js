import { MongoClient, ServerApiVersion } from "mongodb";

const uri = process.env.NEXT_MONGO_URI;
const dbName = process.env.NEXT_MONGODB_NAME;

if (!global._mongoClientPromise) {
  const client = new MongoClient(uri, {
    serverApi: { version: ServerApiVersion.v1, strict: true, deprecationErrors: true },
  });
  global._mongoClientPromise = client.connect();
}

export default async function dbConnect(collectionName) {
  const client = await global._mongoClientPromise;
  return client.db(dbName).collection(collectionName);
}
