import React from "react";
import { User } from "../../../services/user";

export const UserTable = ({
  users,
  renderActions,
}: {
  users: User[];
  renderActions: (user: User) => React.ReactNode;
}) => {
  return (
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
        {users.map((user) => (
          <tr key={user.id} className="border-t">
            <td className="px-6 py-4">{user.name}</td>
            <td className="px-6 py-4">{user.email}</td>
            <td className="px-6 py-4">{user.role}</td>
            <td className="px-6 py-4">{renderActions(user)}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};
