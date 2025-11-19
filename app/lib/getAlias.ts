import { getDb } from "@/db";
import { UrlShorten } from "@/types";

export async function getAlias(alias: string): Promise<UrlShorten | null> {
    try {
        if (!alias) {
            throw new Error('Alias is required');
        }

        // Connect to database
        const db = await getDb();
        const collection = db.collection<UrlShorten>('urls');

        // Find the URL mapping by alias
        const urlMapping = await collection.findOne({ alias });
        return urlMapping;

    } catch (error) {
        console.error('Error finding alias:', error);
        throw error; 
    }
}