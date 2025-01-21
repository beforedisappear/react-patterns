export function SelectField({
  label,
  name,
  value,
  options,
  emptyOptionTitle,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  options: { id: string; title: string }[];
  emptyOptionTitle: string;
  onChange: (e: React.ChangeEvent<HTMLSelectElement>) => void;
}) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-700">{label}</label>
      <select
        name={name}
        value={value}
        onChange={onChange}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      >
        <option value="">{emptyOptionTitle}</option>
        {options.map((option) => (
          <option key={option.id} value={option.id}>
            {option.title}
          </option>
        ))}
      </select>
    </div>
  );
}
