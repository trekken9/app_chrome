/**
 * Media types for content script
 */
export declare enum MediaSource {
    CHAT = "chat",
    LETTER = "letter"
}
export interface Media {
    from: MediaSource;
    content: string;
    isViewed: boolean;
}
export interface MediaResponse {
    thumb_link?: string;
    message_thumb?: string;
    message_content: string;
    read_status?: number;
    payed?: number;
}
//# sourceMappingURL=media.types.d.ts.map