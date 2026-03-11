import { User } from '../types/auth.types';
/**
 * Mock Service - Provides mock responses for local mode operation
 */
export declare class MockService {
    /**
     * Get mock user for local development
     */
    static getMockUser(): User;
    /**
     * Generate mock response based on URL and HTTP method
     */
    static getMockResponse(url: string, method?: string): any;
    /**
     * Validate hardcoded login credentials
     */
    static validateLogin(operator: string, password: string): boolean;
    /**
     * Generate mock token
     */
    static generateMockToken(): string;
}
//# sourceMappingURL=mock.service.d.ts.map