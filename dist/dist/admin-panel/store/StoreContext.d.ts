import React, { ReactNode } from 'react';
import { StoreContextType, Filter, Pagination } from '../types/settings.types';
export declare const initialFilter: Filter;
export declare const initialPagination: Pagination;
export declare const StoreContext: React.Context<StoreContextType>;
interface StoreProviderProps {
    children: ReactNode;
}
export declare const StoreProvider: React.FC<StoreProviderProps>;
export {};
//# sourceMappingURL=StoreContext.d.ts.map