import { Column } from "../../domain";

export const ColumnSearch = ({
  setColumnSearchQueries,
  column,
  columnSearchQueries,
}: {
  column: Column;
  columnSearchQueries: { [columnId: string]: string };
  setColumnSearchQueries: React.Dispatch<
    React.SetStateAction<{ [columnId: string]: string }>
  >;
}) => {
  return (
    <input
      type="text"
      placeholder="Search in column..."
      value={columnSearchQueries[column.id] || ""}
      onChange={(e) =>
        setColumnSearchQueries({
          ...columnSearchQueries,
          [column.id]: e.target.value,
        })
      }
      className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
    />
  );
};
