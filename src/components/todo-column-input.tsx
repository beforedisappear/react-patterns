export function TodoColumnInput({
  column,
  columnSearchQueries,
  setColumnSearchQueries,
}: {
  column: {
    id: string;
    title: string;
  };
  columnSearchQueries: Record<string, string>;
  setColumnSearchQueries: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
}) {
  return (
    <input
      type="text"
      placeholder="Search in column..."
      value={columnSearchQueries[column.id] || ""}
      onChange={(e) =>
        setColumnSearchQueries((prev) => ({
          ...prev,
          [column.id]: e.target.value,
        }))
      }
      className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
    />
  );
}
