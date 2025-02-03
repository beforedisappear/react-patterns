import { Column } from "../App.tsx";

export function ColumnSearch({
  column,
  columnSearchQueries,
  setColumnSearchQueries,
}: {
  column: Column;
  columnSearchQueries: Record<string, string>;
  setColumnSearchQueries: (
    columnSearchQueries: (
      prev: Record<string, string>,
    ) => Record<string, string>,
  ) => void;
}) {
  return (
    <div className="mb-4">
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
    </div>
  );
}
