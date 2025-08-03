import { User } from "../model/types";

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
          {renderCell.map((cell) => (
            <td className="px-6 py-4">{cell(user)}</td>
          ))}
        </tr>
      ))}
    </>
  );
}
