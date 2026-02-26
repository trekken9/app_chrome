import React, { ReactNode } from 'react';
import { AuthState } from '../types/auth.types';
interface AuthContextType {
    authState: AuthState;
    setAuthState: React.Dispatch<React.SetStateAction<AuthState>>;
    isAuthLoading: boolean;
    setIsAuthLoading: React.Dispatch<React.SetStateAction<boolean>>;
}
export declare const AuthContext: React.Context<AuthContextType>;
interface AuthProviderProps {
    children: ReactNode;
}
export declare const AuthProvider: React.FC<AuthProviderProps>;
export {};
//# sourceMappingURL=AuthContext.d.ts.map