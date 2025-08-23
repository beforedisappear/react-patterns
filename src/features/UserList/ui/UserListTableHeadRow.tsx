interface Props {
  rows: string[];
}

export function UserListTableHeadRow({ rows }: Props) {
  return (
    <tr className="bg-gray-100">
      {rows.map((row) => (
        <th key={row} className="px-6 py-3 text-left">
          {row}
        </th>
      ))}
    </tr>
  );
}
