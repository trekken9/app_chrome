export interface APIResponse<T = any> {
    data: T;
    error?: string;
}
export interface GetParams {
    url: string;
    useAuth?: boolean;
    options?: RequestInit;
}
export interface PostParams {
    url: string;
    body: any;
    useAuth?: boolean;
    options?: RequestInit;
}
export interface DeleteParams {
    url: string;
    body?: any;
    useAuth?: boolean;
    options?: RequestInit;
}
export interface PatchParams {
    url: string;
    body: any;
    useAuth?: boolean;
    options?: RequestInit;
}
export interface Pagination {
    page: number;
    limit: number;
    total: number;
}
export interface UsersResponse {
    users: any[];
    pagination: Pagination;
}
//# sourceMappingURL=api.types.d.ts.map