/**
 * Action types for earnings transactions
 */
export declare enum ActionType {
    SENT_TEXT = "SENT_TEXT",
    SENT_STICKER = "SENT_STICKER",
    SENT_MAIL = "SENT_MAIL",
    SENT_MAIL_FIRST = "SENT_MAIL_FIRST",
    SENT_MAIL_SECOND = "SENT_MAIL_SECOND",
    SENT_IMAGE = "SENT_IMAGE",
    SENT_IMAGE_MAIL = "SENT_IMAGE_MAIL",
    SENT_VIDEO = "SENT_VIDEO",
    SENT_VIDEO_MAIL = "SENT_VIDEO_MAIL",
    SENT_AUDIO = "SENT_AUDIO",
    GET_VIDEO_MAIL = "GET_VIDEO_MAIL",
    GET_VIDEO_MAIL_NEW = "GET_VIDEO_MAIL_NEW",
    GET_VIDEO = "GET_VIDEO",
    GET_VIDEO_NEW = "GET_VIDEO_NEW",
    GET_IMAGE_MAIL = "GET_IMAGE_MAIL",
    GET_AUDIO_NEW = "GET_AUDIO_NEW",
    GET_CONTACT_APPROVE = "GET_CONTACT_APPROVE",
    READ_MAIL = "READ_MAIL",
    SENT_VIRTUAL_GIFT = "SENT_VIRTUAL_GIFT"
}
/**
 * Human-readable labels for action types
 */
export declare const ACTION_LABELS: Record<string, string>;
/**
 * Transaction/earnings record from API
 */
export interface Transaction {
    action_type: string;
    operator_price: string;
    created_at: string;
    user_id: string;
    profile_id: string;
}
/**
 * Chat mapping entry
 */
export interface ChatMapping {
    chat_uid: string;
    ts: number;
}
/**
 * Chat mappings storage
 */
export type ChatMappings = Record<string, ChatMapping>;
/**
 * Chat list item from API
 */
export interface ChatListItem {
    male_id: string;
    female_id: string;
    chat_uid: string;
}
/**
 * Earnings monitor settings
 */
export interface EarningsSettings {
    interval: number;
    fade: number;
    rows: number;
    noMsg: boolean;
    noStk: boolean;
    hideHdr: boolean;
}
/**
 * Profile balance response
 */
export interface ProfileBalance {
    balance: number;
}
//# sourceMappingURL=earnings.types.d.ts.map