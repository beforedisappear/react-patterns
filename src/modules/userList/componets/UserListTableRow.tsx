import { User } from "@/interfaces/user";

type RenderCell = (user: User) => React.ReactNode;

interface Props {
  users: User[];
  renderCell: RenderCell[];
}

export function UserListTableRow({ users, renderCell }: Props) {
  return (
    <>
      {users.map((user) => (
        <tr key={user.id} className="border-t">
          {renderCell.map((cell, index) => (
            <td className="px-6 py-4" key={`${user.id}-${index}`}>
              {cell(user)}
            </td>
          ))}
        </tr>
      ))}
    </>
  );
}
