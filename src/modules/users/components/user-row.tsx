import type { FC, PropsWithChildren } from "react";
import type { User } from "@/interfaces/user-modal-events";

export const UserRow: FC<PropsWithChildren<UserRowProps>> = ({
  user,
  editUser,
  deleteUser,
}) => {
  return (
    <tr key={user.id} className="border-t">
      <td className="px-6 py-4">{user.name}</td>
      <td className="px-6 py-4">{user.email}</td>
      <td className="px-6 py-4">{user.role}</td>
      <td className="px-6 py-4">
        <button className="text-blue-500 mr-2" onClick={() => editUser(user)}>
          Edit
        </button>
        <button className="text-red-500" onClick={() => deleteUser(user.id)}>
          Delete
        </button>
      </td>
    </tr>
  );
};

type UserRowProps = {
  user: User;
  editUser: (user: User) => void;
  deleteUser: (id: string) => Promise<void>;
};
