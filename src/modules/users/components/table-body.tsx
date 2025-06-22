export function TableBody({
  users,
  onEditUser,
  onDeleteUser,
}: {
  users: User[];
  onEditUser: (user: User) => void;
  onDeleteUser: (id: string) => void;
}) {
  return (
    <tbody>
      {users.map((user) => (
        <tr key={user.id} className="border-t">
          <td className="px-6 py-4">{user.name}</td>
          <td className="px-6 py-4">{user.email}</td>
          <td className="px-6 py-4">{user.role}</td>
          <td className="px-6 py-4">
            <button
              className="text-blue-500 mr-2"
              onClick={() => {
                onEditUser(user);
              }}
            >
              Edit
            </button>
            <button
              className="text-red-500"
              onClick={() => onDeleteUser(user.id)}
            >
              Delete
            </button>
          </td>
        </tr>
      ))}
    </tbody>
  );
}
