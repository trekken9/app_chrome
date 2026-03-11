import React from 'react';
interface User {
    id: string;
    name: string;
    operator: string;
    role: number;
}
interface UsersListProps {
    users: User[];
}
declare const UsersList: React.FC<UsersListProps>;
export default UsersList;
//# sourceMappingURL=UsersList.d.ts.map