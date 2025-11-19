'use client';

import { useState } from 'react';
import { shortenUrl, searchAlias } from '@/app/actions';

export default function UrlForm() {
    const [url, setUrl] = useState('');
    const [alias, setAlias] = useState('');
    const [shortenedUrl, setShortenedUrl] = useState('');
    const [shortenError, setShortenError] = useState('');
    const [isShortening, setIsShortening] = useState(false);

    const [searchAliasInput, setSearchAliasInput] = useState('');
    const [foundUrl, setFoundUrl] = useState('');
    const [searchError, setSearchError] = useState('');
    const [isSearching, setIsSearching] = useState(false);

    const handleShorten = async (e: React.FormEvent) => {
        e.preventDefault();
        setShortenError('');
        setShortenedUrl('');
        setIsShortening(true);

        try {
            const result = await shortenUrl(url, alias);
            
            if (result.success) {
                const shortUrl = `${window.location.origin}/${result.alias}`;
                setShortenedUrl(shortUrl);
                setUrl('');
                setAlias('');
            } else {
                setShortenError(result.error || 'Failed to create short URL');
            }
        } catch (error: any) {
            setShortenError('Failed to create short URL');
        } finally {
            setIsShortening(false);
        }
    };

    const handleSearch = async (e: React.FormEvent) => {
        e.preventDefault();
        setSearchError('');
        setFoundUrl('');
        setIsSearching(true);

        try {
            const result = await searchAlias(searchAliasInput);
            
            if (result.success) {
                const shortUrl = `${window.location.origin}/${result.alias}`;
                setFoundUrl(shortUrl);
            } else {
                setSearchError(result.error || 'Alias not found');
            }
        } catch (error: any) {
            setSearchError('Failed to search for alias');
        } finally {
            setIsSearching(false);
        }
    };

    const copyToClipboard = (text: string) => {
        navigator.clipboard.writeText(text);
        alert('Copied to clipboard!');
    };

    return (
        <div className="max-w-2xl mx-auto p-6 space-y-8 w-full">
            {/* Shorten URL Form */}
            <div className="bg-[#7a1a1a] shadow-lg rounded-lg p-6 border-2 border-[#f7f3c7]">
                <h2 className="text-2xl font-bold mb-4 text-[#f7f3c7]">Shorten URL</h2>
                <form onSubmit={handleShorten} className="space-y-4">
                    <div>
                        <label htmlFor="url" className="block text-sm font-medium mb-2 text-[#f7f3c7]">
                            URL
                        </label>
                        <input
                            type="text"
                            id="url"
                            value={url}
                            onChange={(e) => setUrl(e.target.value)}
                            placeholder="https://example.com"
                            required
                            className="w-full px-4 py-2 border-2 border-[#f7f3c7] rounded-md focus:ring-2 focus:ring-[#f7f3c7] focus:border-transparent bg-[#510909] text-[#f7f3c7] placeholder-[#f7f3c780]"
                        />
                    </div>
                    <div>
                        <label htmlFor="alias" className="block text-sm font-medium mb-2 text-[#f7f3c7]">
                            Alias
                        </label>
                        <input
                            type="text"
                            id="alias"
                            value={alias}
                            onChange={(e) => setAlias(e.target.value)}
                            placeholder="my-cool-link"
                            required
                            className="w-full px-4 py-2 border-2 border-[#f7f3c7] rounded-md focus:ring-2 focus:ring-[#f7f3c7] focus:border-transparent bg-[#510909] text-[#f7f3c7] placeholder-[#f7f3c780]"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isShortening}
                        className="w-full bg-[#f7f3c7] text-[#510909] py-2 px-4 rounded-md hover:bg-[#e8e4b8] disabled:bg-[#f7f3c780] disabled:cursor-not-allowed font-bold transition-colors"
                    >
                        {isShortening ? 'Shortening...' : 'Shorten'}
                    </button>
                </form>

                {shortenedUrl && (
                    <div className="mt-4 p-4 bg-[#510909] border-2 border-[#f7f3c7] rounded-md">
                        <p className="text-sm font-medium text-[#f7f3c7] mb-2">
                            Shortened URL:
                        </p>
                        <div className="flex items-center gap-2">
                            <code className="flex-1 text-[#f7f3c7] break-all">
                                {shortenedUrl}
                            </code>
                            <button
                                onClick={() => copyToClipboard(shortenedUrl)}
                                className="px-3 py-1 bg-[#f7f3c7] text-[#510909] rounded hover:bg-[#e8e4b8] text-sm font-semibold transition-colors"
                            >
                                Copy
                            </button>
                        </div>
                    </div>
                )}

                {shortenError && (
                    <div className="mt-4 p-4 bg-[#510909] border-2 border-[#ff6b6b] rounded-md">
                        <p className="text-sm text-[#ff6b6b]">{shortenError}</p>
                    </div>
                )}
            </div>

            {/* Search URL Form */}
            <div className="bg-[#7a1a1a] shadow-lg rounded-lg p-6 border-2 border-[#f7f3c7]">
                <h2 className="text-2xl font-bold mb-4 text-[#f7f3c7]">Search for Shortened URL</h2>
                <form onSubmit={handleSearch} className="space-y-4">
                    <div>
                        <label htmlFor="searchAlias" className="block text-sm font-medium mb-2 text-[#f7f3c7]">
                            Alias
                        </label>
                        <input
                            type="text"
                            id="searchAlias"
                            value={searchAliasInput}
                            onChange={(e) => setSearchAliasInput(e.target.value)}
                            placeholder="my-cool-link"
                            required
                            className="w-full px-4 py-2 border-2 border-[#f7f3c7] rounded-md focus:ring-2 focus:ring-[#f7f3c7] focus:border-transparent bg-[#510909] text-[#f7f3c7] placeholder-[#f7f3c780]"
                        />
                    </div>
                    <button
                        type="submit"
                        disabled={isSearching}
                        className="w-full bg-[#f7f3c7] text-[#510909] py-2 px-4 rounded-md hover:bg-[#e8e4b8] disabled:bg-[#f7f3c780] disabled:cursor-not-allowed font-bold transition-colors"
                    >
                        {isSearching ? 'Searching...' : 'Search'}
                    </button>
                </form>

                {foundUrl && (
                    <div className="mt-4 p-4 bg-[#510909] border-2 border-[#f7f3c7] rounded-md">
                        <p className="text-sm font-medium text-[#f7f3c7] mb-2">
                            Found URL:
                        </p>
                        <div className="flex items-center gap-2">
                            <code className="flex-1 text-[#f7f3c7] break-all">
                                {foundUrl}
                            </code>
                            <button
                                onClick={() => copyToClipboard(foundUrl)}
                                className="px-3 py-1 bg-[#f7f3c7] text-[#510909] rounded hover:bg-[#e8e4b8] text-sm font-semibold transition-colors"
                            >
                                Copy
                            </button>
                        </div>
                    </div>
                )}

                {searchError && (
                    <div className="mt-4 p-4 bg-[#510909] border-2 border-[#ff6b6b] rounded-md">
                        <p className="text-sm text-[#ff6b6b]">{searchError}</p>
                    </div>
                )}
            </div>
        </div>
    );
}