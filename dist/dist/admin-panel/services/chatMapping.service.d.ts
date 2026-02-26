import { ChatMappings, ChatListItem } from '../types/earnings.types';
export declare class ChatMappingService {
    /**
     * Get all chat mappings from storage
     */
    static getMappings(): Promise<ChatMappings>;
    /**
     * Save chat mappings to storage
     */
    static saveMappings(mappings: ChatMappings): Promise<void>;
    /**
     * Add or update a chat mapping
     */
    static addMapping(maleId: string, femaleId: string, chatUid: string): Promise<void>;
    /**
     * Get chat UID for a user pair
     */
    static getChatUid(maleId: string, femaleId: string): Promise<string | null>;
    /**
     * Batch add mappings from chat list
     */
    static addMappingsFromList(items: ChatListItem[]): Promise<void>;
    /**
     * Clean up old mappings (older than RETENTION_DAYS)
     */
    private static cleanupOldMappings;
    /**
     * Get unknown transaction keys (transactions without chat mapping)
     */
    static getUnknownKeys(transactions: Array<{
        user_id: string;
        profile_id: string;
    }>): Promise<Set<string>>;
    /**
     * Check if a transaction has a known chat mapping
     */
    static hasMapping(userId: string, profileId: string): Promise<boolean>;
}
//# sourceMappingURL=chatMapping.service.d.ts.map