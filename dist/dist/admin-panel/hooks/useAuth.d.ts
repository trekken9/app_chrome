import { LoginCredentials, ChangePasswordCredentials } from '../types/auth.types';
export declare const useAuth: () => {
    login: (credentials: LoginCredentials) => Promise<void>;
    logout: () => Promise<void>;
    checkToken: () => Promise<void>;
    checkAlphaToken: () => Promise<void>;
    changePassword: (credentials: ChangePasswordCredentials) => Promise<import("../types/api.types").APIResponse<any>>;
    authState: import("../types/auth.types").AuthState;
    isAuthLoading: boolean;
};
//# sourceMappingURL=useAuth.d.ts.map