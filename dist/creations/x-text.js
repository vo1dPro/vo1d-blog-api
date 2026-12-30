import { z } from 'zod';
import { StaleWhileRevalidateCache } from './upstream-cache.js';
const count = z.number().int().nonnegative().max(Number.MAX_SAFE_INTEGER).optional().catch(undefined);
const tweetSchema = z.object({
    id: z.string(), text: z.string().min(1), author: z.object({ screen_name: z.string() }),
    replies: count, retweets: count, quotes: count, views: count, likes: count,
});
export function parseXDetails(value, id, owner) {
    const result = z.object({ tweet: tweetSchema }).safeParse(value);
    if (!result.success || result.data.tweet.id !== id || result.data.tweet.author.screen_name.toLowerCase() !== owner.toLowerCase())
        return;
    const tweet = result.data.tweet;
    const metrics = {};
    for (const [key, value] of Object.entries({ replies: tweet.replies, reposts: tweet.retweets, quotes: tweet.quotes, views: tweet.views, likes: tweet.likes })) {
        if (value !== undefined)
            metrics[key] = value;
    }
    return { text: tweet.text, metrics };
}
export function parseXText(value, id, owner) {
    return parseXDetails(value, id, owner)?.text;
}
export class XTextResolver {
    cache = new StaleWhileRevalidateCache(300_000, 60_000);
    async resolve(id, owner) {
        return (await this.resolveDetails(id, owner))?.text;
    }
    resolveDetails(id, owner) {
        return this.cache.get(`${owner}:${id}`, () => this.fetch(id, owner));
    }
    async fetch(id, owner) {
        try {
            const response = await fetch(`https://api.fxtwitter.com/status/${id}`, {
                signal: AbortSignal.timeout(5000), headers: { Accept: 'application/json' }, redirect: 'error',
            });
            if (!response.ok)
                return;
            const value = await response.json();
            return parseXDetails(value, id, owner);
        }
        catch {
            return undefined;
        }
    }
}
//# sourceMappingURL=x-text.js.map