import type { FC, ReactNode, PropsWithChildren } from "react";

export const UsersTable: FC<PropsWithChildren<UserTableProps>> = ({ body }) => {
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
        <tbody>{body}</tbody>
      </table>
    </div>
  );
};

type UserTableProps = {
  body: ReactNode;
};
