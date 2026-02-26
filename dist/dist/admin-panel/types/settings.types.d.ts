export interface TelescopeSettings {
    emojiSelectorShortcut?: string;
    translateShortcut?: string;
    autoToggleSwitch?: boolean;
    blurChatMedia?: boolean;
    emojiSelector?: boolean;
    openEmojiSelectorOnInputFocus?: boolean;
    showPrevSentMedias?: boolean;
    targetLang?: string;
    translateInputText?: boolean;
    translateOnlyOnAlphaData?: boolean;
    translateSelectedText?: boolean;
    translateSelectedTextMode?: string;
    translationTooltipZoom?: number;
    fieldTargetLang?: string;
}
export interface Filter {
    [key: string]: any;
}
export interface StoreContextType {
    users: any[];
    setUsers: (users: any[]) => void;
    filter: Filter;
    setFilter: (filter: Filter) => void;
    pagination: Pagination;
    setPagination: (pagination: Pagination) => void;
    usersCount: number;
    setUsersCount: (count: number) => void;
    telescopeSettings: TelescopeSettings | null;
    setTelescopeSettings: (settings: TelescopeSettings | null) => void;
}
export interface Pagination {
    page: number;
    limit: number;
    total: number;
}
//# sourceMappingURL=settings.types.d.ts.map