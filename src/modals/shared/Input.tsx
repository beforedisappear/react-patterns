type Props = {
  label: string;
  value: string | number | readonly string[] | undefined;
  setCardTitle: (value: string) => void;
};

export const Input = ({ label, value, setCardTitle }: Props) => (
  <div>
    <label className="block text-sm font-medium text-gray-700">{label}</label>
    <input
      type="text"
      value={value}
      onChange={(e) => setCardTitle(e.target.value)}
      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      required
      autoFocus
    />
  </div>
);
