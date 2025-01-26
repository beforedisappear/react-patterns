import { Column, ColumnId } from "../domain";

export const SelectColumnField = ({
  value,
  columns,
  onChange,
}: {
  columns: Column[];
  value?: ColumnId;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">Column</label>
      <select
        value={value}
        onChange={onChange}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">No Column</option>
        {columns.map((column) => (
          <option key={column.id} value={column.id}>
            {column.title}
          </option>
        ))}
      </select>
    </div>
  );
};
