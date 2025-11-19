import { getDb } from "@/db";
import { UrlShorten } from "@/types";

// Helper function to validate URL
function isValidUrl(urlString: string): boolean {
    try {
        const url = new URL(urlString);
        return url.protocol === 'http:' || url.protocol === 'https:';
    } catch {
        return false;
    }
}

export async function addUrl(
    url: string,
    alias: string
): Promise<UrlShorten> {
    try {
        // make sure both url and alias have been provided
        if (!url || !alias){
            throw new Error('Both URL and alias are required');
        }

        //check if url is valid
        if (!isValidUrl(url)) {
            throw new Error('Invalid URL. Please provide a valid URL with http:// or https://');
        }

        // Connect to database
        const db = await getDb();
        const collection = db.collection<UrlShorten>('urls');

        // Check if alias already exists
        const existing = await collection.findOne({ alias });
        if (existing) {
            throw new Error('Alias already taken. Please choose a different one.');
        }

        // Create the URL mapping
        const newEntry: UrlShorten = {
            alias,
            originalUrl: url,
            createdAt: new Date()
        };

        // Insert into database
        await collection.insertOne(newEntry);

        return newEntry;
    } catch (error) {
        console.error('Error in AddUrl:', error);
        throw error; 
    }
}