'use server';

import { addUrl } from '@/app/lib/shorten';
import { getAlias } from '@/app/lib/getAlias';

export async function shortenUrl(url: string, alias: string) {
    try {
        await addUrl(url, alias);
        return { 
            success: true, 
            alias,
            error: null 
        };
    } catch (error: any) {
        return { 
            success: false, 
            alias: null,
            error: error.message 
        };
    }
}

export async function searchAlias(alias: string) {
    try {
        const result = await getAlias(alias);
        if (result) {
            return { 
                success: true, 
                alias: result.alias,
                originalUrl: result.originalUrl,
                error: null 
            };
        } else {
            return { 
                success: false, 
                alias: null,
                originalUrl: null,
                error: 'Alias not found' 
            };
        }
    } catch (error: any) {
        return { 
            success: false, 
            alias: null,
            originalUrl: null,
            error: error.message 
        };
    }
}