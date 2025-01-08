type Props = {
  label: string;
  value: string | number | readonly string[] | undefined;
  onChange: (value: string) => void;
};

export const TextArea = ({ label, value, onChange }: Props) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <textarea
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      rows={3}
      required
    />
  </div>
);
