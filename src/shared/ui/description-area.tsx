type Props = {
  description: string;
  onChange: (description: string) => void;
};

export const DescriptionArea = ({ description, onChange }: Props) => {
  return (
    <>
      <label className="block text-sm font-medium text-gray-700">
        Description
      </label>
      <textarea
        value={description}
        onChange={(e) => onChange(e.target.value)}
        className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
        rows={3}
        required
      />
    </>
  );
};
