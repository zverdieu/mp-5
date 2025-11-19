import { MongoClient, Db } from 'mongodb';

const uri = process.env.MONGO_URI!;
if (!uri) throw new Error('MONGO_URI must be set');

let clientPromise: Promise<MongoClient>;

// In development, use a global variable to preserve the client across hot reloads
if (process.env.NODE_ENV === 'development') {
    let globalWithMongo = global as typeof globalThis & {
        _mongoClientPromise?: Promise<MongoClient>;
    };
    
    if (!globalWithMongo._mongoClientPromise) {
        const client = new MongoClient(uri);
        globalWithMongo._mongoClientPromise = client.connect();
    }
    clientPromise = globalWithMongo._mongoClientPromise;
} else {
    // In production, create a new client
    const client = new MongoClient(uri);
    clientPromise = client.connect();
}

export async function getDb(): Promise<Db> {
    const connectedClient = await clientPromise;
    return connectedClient.db('shorturls');
}