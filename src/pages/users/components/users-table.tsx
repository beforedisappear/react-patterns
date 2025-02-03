import { User } from "../types";

export function UsersTable({
  filteredUsers,
  tableActions,
}: {
  filteredUsers: User[];
  tableActions: (user: User) => React.ReactNode;
}) {
  return (
    <div className="bg-white shadow-md rounded">
      <table className="min-w-full">
        <thead>
          <tr className="bg-gray-100">
            <th className="px-6 py-3 text-left">Name</th>
            <th className="px-6 py-3 text-left">Email</th>
            <th className="px-6 py-3 text-left">Role</th>
            <th className="px-6 py-3 text-left">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredUsers.map((user) => (
            <tr key={user.id} className="border-t">
              <td className="px-6 py-4">{user.name}</td>
              <td className="px-6 py-4">{user.email}</td>
              <td className="px-6 py-4">{user.role}</td>
              <td className="px-6 py-4">{tableActions(user)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
