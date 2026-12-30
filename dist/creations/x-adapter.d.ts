import type { Tweet } from 'react-tweet/api';
export declare function xPostId(input: string): string;
/** The same contract can be produced by future Douyin/Bilibili adapters. */
export declare function fromXTweet(tweet: Tweet, owner: string): {
    quote?: {
        author: {
            name: string;
            handle: string;
            avatarUrl: string;
            verified: boolean;
        };
        body: {
            kind: string;
            text: string;
        }[];
        media: {
            kind: "image" | "video";
            alt: string;
            url?: string;
            posterUrl?: string;
            width?: number;
            height?: number;
        }[];
    };
    author: {
        name: string;
        handle: string;
        avatarUrl: string;
        verified: boolean;
    };
    body: {
        kind: string;
        text: string;
    }[];
    media: {
        kind: "image" | "video";
        alt: string;
        url?: string;
        posterUrl?: string;
        width?: number;
        height?: number;
    }[];
    id: string;
    platform: string;
    sourceUrl: string;
    publishedAt: string;
    metrics: Record<string, number>;
    textStatus: string;
};
//# sourceMappingURL=x-adapter.d.ts.map