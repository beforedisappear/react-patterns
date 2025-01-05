interface Options {
  id: string;
  title: string;
}

type Props = {
  options: Options[];
  value: string;
  handleSelect: (id: string) => void;
  label?: string
}

const Dropdown = ({ options, value, handleSelect, label }: Props) => {
  return (
    <div>
      {label && (
        <label className="block text-sm font-medium text-gray-700">
          {label}
        </label>
      )}
      <select
        value={value}
        onChange={(e) => handleSelect(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">No Column</option>
        {options.map((column) => (
          <option key={column.id} value={column.id}>
            {column.title}
          </option>
        ))}
      </select>
    </div>
  );
};

export default Dropdown;