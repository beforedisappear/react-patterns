import { useEffect, useState } from "react";
import { columnsApi } from "../api.ts";
import { Column } from "../types.ts";
import { cn } from "../../../shared/lib/merge-classes.ts";

type ColumnSelectProps = {
  value: string | null;
  onChange: (value: string) => void;
  className?: string;
};

export const ColumnsSelect = ({
  value,
  onChange,
  className,
}: ColumnSelectProps) => {
  const [columns, setColumns] = useState<Column[]>([]);

  useEffect(() => {
    columnsApi
      .getColumns()
      .then((response) => setColumns(response.data))
      .catch(console.error);
  }, []);

  return (
    <select
      value={value ? value : undefined}
      onChange={(e) => onChange(e.target.value)}
      className={cn(
        "block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500",
        className,
      )}
    >
      <option value="">No Column</option>
      {columns.map((column) => (
        <option key={column.id} value={column.id}>
          {column.title}
        </option>
      ))}
    </select>
  );
};
