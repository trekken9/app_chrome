export interface User {
    id: string;
    name: string;
    role: number;
    operator: string;
    workspace: string;
    team: string;
    permissions: string[];
}
export interface AuthState {
    token: string | null;
    user: User | null;
    alphaToken: string | null;
}
export interface LoginCredentials {
    operator: string;
    password: string;
}
export interface ChangePasswordCredentials {
    oldPassword: string;
    newPassword: string;
}
//# sourceMappingURL=auth.types.d.ts.map