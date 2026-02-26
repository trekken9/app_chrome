import { GetParams, PostParams, DeleteParams, PatchParams, APIResponse } from '../types/api.types';
/**
 * API Hook - Handles all HTTP requests with mock responses for local mode
 */
export declare const useAPI: () => {
    get: <T = any>(params: GetParams) => Promise<APIResponse<T>>;
    post: <T = any>(params: PostParams) => Promise<APIResponse<T>>;
    del: <T = any>(params: DeleteParams) => Promise<APIResponse<T>>;
    patch: <T = any>(params: PatchParams) => Promise<APIResponse<T>>;
    getToken: () => Promise<string | null>;
};
//# sourceMappingURL=useAPI.d.ts.map