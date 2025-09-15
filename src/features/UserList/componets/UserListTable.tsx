interface Props {
  head: React.ReactNode;
  body: React.ReactNode;
}

export function UserListTable({ head, body }: Props) {
  return (
    <div className="bg-white shadow-md rounded">
      <table className="min-w-full">
        <thead>{head}</thead>
        <tbody>{body}</tbody>
      </table>
    </div>
  );
}
