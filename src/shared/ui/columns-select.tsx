import { Column } from "../../app/App.tsx";

type Props = {
  columns: Column[];
  cardColumnId: string;
  onChange: (value: string) => void;
};
export const ColumnsSelect = ({ columns, cardColumnId, onChange }: Props) => {
  return (
    <>
      <label className="block text-sm font-medium text-gray-700">Column</label>
      <select
        value={cardColumnId}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">No Column</option>
        {columns.map((column) => (
          <option key={column.id} value={column.id}>
            {column.title}
          </option>
        ))}
      </select>
    </>
  );
};
