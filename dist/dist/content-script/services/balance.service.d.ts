/**
 * Balance Widget - Shows operator balance from alpha.date API
 */
export interface BalanceData {
    balance: string;
    dailyPlan: string | null;
    timestamp: number;
}
export declare class BalanceService {
    private static readonly CACHE_KEY;
    private static readonly CACHE_DURATION;
    /**
     * Get cached balance data
     */
    static getCache(): BalanceData | null;
    /**
     * Set balance cache
     */
    static setCache(data: BalanceData): void;
    /**
     * Fetch balance from alpha.date API
     */
    static fetchBalance(): Promise<number>;
    /**
     * Get daily plan from localStorage (local mode)
     */
    static getDailyPlan(): string | null;
    /**
     * Update balance and cache it
     */
    static updateBalance(): Promise<BalanceData>;
}
//# sourceMappingURL=balance.service.d.ts.map