interface Props {
  columnId: string;
  columnSearchQueries: Record<string, string>;
  setColumnSearchQueries: React.Dispatch<
    React.SetStateAction<Record<string, string>>
  >;
}

export function ColumnSearch(props: Props) {
  const { columnId, columnSearchQueries, setColumnSearchQueries } = props;

  return (
    <div className="mb-4">
      <input
        type="text"
        placeholder="Search in column..."
        value={columnSearchQueries[columnId] || ""}
        onChange={(e) =>
          setColumnSearchQueries((prev) => ({
            ...prev,
            [columnId]: e.target.value,
          }))
        }
        className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
}
