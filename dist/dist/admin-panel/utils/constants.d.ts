export declare const ROUTES: {
    readonly LOGIN: "/login";
    readonly REGISTER: "/register";
    readonly MAIN: "/main";
    readonly LIGHT_MODE: "/light-mode";
    readonly USERS: "/users";
    readonly TEAMS: "/teams";
    readonly WORKSPACES: "/workspaces";
    readonly ANALYTICS: "/analytics";
    readonly SETTINGS: "/settings";
};
export declare const AUTH_ROUTES: ("/login" | "/register")[];
export declare const DEFAULT_PAGE_SIZE = 10;
export declare const DEFAULT_PAGE = 1;
export declare const initialPagination: {
    page: number;
    limit: number;
    total: number;
};
export declare const API_URL = "https://telescopeexpress-production.up.railway.app";
export declare const USER_ROLES: {
    readonly ADMIN: 4;
    readonly OPERATOR: 3;
    readonly MANAGER: 2;
    readonly USER: 1;
};
export declare const LOCAL_CREDENTIALS: {
    readonly operators: readonly ["admin", "admin@local.dev"];
    readonly password: "admin";
};
//# sourceMappingURL=constants.d.ts.map