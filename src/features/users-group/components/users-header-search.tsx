export function UsersHeaderSearch({
  q,
  onChangeQ,
}: {
  q: string;
  onChangeQ: (query: string) => void;
}) {
  return (
    <input
      type="text"
      placeholder="Search users..."
      className="p-2 border rounded"
      value={q}
      onChange={(e) => onChangeQ(e.target.value)}
    />
  );
}
