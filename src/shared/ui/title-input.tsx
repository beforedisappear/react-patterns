type Props = {
  title: string;
  onChange: (title: string) => void;
};

export const TitleInput = ({ title, onChange }: Props) => {
  return (
    <input
      type="text"
      value={title}
      onChange={(e) => onChange(e.target.value)}
      className="mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500"
      required
      autoFocus
    />
  );
};
