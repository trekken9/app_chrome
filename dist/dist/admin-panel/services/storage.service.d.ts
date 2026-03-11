/**
 * Storage Service - Wrapper for localStorage operations
 */
export declare class LocalStorage {
    /**
     * Get item from localStorage
     */
    static get<T = any>(key: string): Promise<T | null>;
    /**
     * Set item in localStorage
     */
    static set<T = any>(key: string, value: T): Promise<void>;
    /**
     * Remove item from localStorage
     */
    static remove(key: string): Promise<void>;
    /**
     * Clear all items from localStorage
     */
    static clearAll(): Promise<void>;
}
/**
 * Chrome Storage Service - Wrapper for chrome.storage.local operations
 */
export declare class ChromeStorage {
    /**
     * Get item from chrome.storage.local
     */
    static get<T = any>(key: string): Promise<T | null>;
    /**
     * Set item in chrome.storage.local
     */
    static set<T = any>(key: string, value: T): Promise<void>;
    /**
     * Remove item from chrome.storage.local
     */
    static remove(key: string): Promise<void>;
    /**
     * Clear all items from chrome.storage.local
     */
    static clearAll(): Promise<void>;
}
//# sourceMappingURL=storage.service.d.ts.map