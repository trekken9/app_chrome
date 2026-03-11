/**
 * Translation Service - Handles text translation (DISABLED in local mode)
 */
export interface TranslationResult {
    result: string | null;
    error?: string;
}
export declare class TranslationService {
    /**
     * Get translation (disabled in local mode)
     * Returns null result silently
     */
    static getTranslation(text: string, targetLang: string, element?: HTMLElement): Promise<TranslationResult>;
    /**
     * Check if translation is available
     */
    static isAvailable(): boolean;
}
//# sourceMappingURL=translation.service.d.ts.map