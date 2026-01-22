/**
 * Common event types for messaging between extension components
 */
export declare const GET_TOKEN = "GET_TOKEN";
export declare const LOGOUT = "LOGOUT";
export declare const SAVE_TOKEN = "SAVE_TOKEN";
export declare const GET_ACTIVE_TAB_URL = "GET_ACTIVE_TAB_URL";
export interface Message {
    type: string;
    payload?: any;
}
export interface TokenMessage extends Message {
    type: typeof GET_TOKEN | typeof SAVE_TOKEN;
    token?: string;
}
export interface LogoutMessage extends Message {
    type: typeof LOGOUT;
}
export interface TabUrlMessage extends Message {
    type: typeof GET_ACTIVE_TAB_URL;
    url?: string;
}
//# sourceMappingURL=events.d.ts.map