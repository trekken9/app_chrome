import { Transaction, ChatListItem } from '../types/earnings.types';
export declare class EarningsService {
    /**
     * Fetch profile balance from external API
     */
    static getProfileBalance(profileId: string): Promise<number | null>;
    /**
     * Fetch today's earnings/transactions
     */
    static getTodayEarnings(token: string): Promise<Transaction[]>;
    /**
     * Fetch chat list to get chat UIDs
     */
    static getChatList(token: string, page?: number, chatType?: string, onlineStatus?: number): Promise<ChatListItem[]>;
    /**
     * Calculate total earnings from transactions
     */
    static calculateTotal(transactions: Transaction[]): number;
}
//# sourceMappingURL=earnings.service.d.ts.map