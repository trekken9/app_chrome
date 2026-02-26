/**
 * Media Service
 * Handles fetching previously sent media from alpha.date API
 */
import { Media } from '../types/media.types';
/**
 * Get sent medias for a specific chat
 */
export declare function getSentMedias(chatId: string): Promise<Media[]>;
/**
 * Get sent medias for a letter (by operator and male IDs)
 */
export declare function getSentLetterMedias(operatorId: string, maleId: string): Promise<Media[]>;
//# sourceMappingURL=media.service.d.ts.map