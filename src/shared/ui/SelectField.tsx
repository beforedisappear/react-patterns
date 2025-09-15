interface SelectFieldProps<T extends { id: string; title: string }> {
  label: string;
  value: T["id"];
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
  options: T[];
  placeholder?: string;
}

export const SelectField = <T extends { id: string; title: string }>({
  label,
  value,
  onChange,
  options = [],
  placeholder = "Select an option",
}: SelectFieldProps<T>) => {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <select
        value={value}
        onChange={onChange}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.title}
          </option>
        ))}
      </select>
    </div>
  );
};
