type Props = {
  value: Record<string, string>;
  setValue: (value: Record<string, string>) => void;
  columnId: string;
  className?: string;
};

export const ColumnSearch = ({ value, setValue, columnId }: Props) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = {
      ...value,
      [columnId]: e.target.value,
    };
    setValue(newValue);
  };
  return (
    <div className={"mb-4 w-[300px]"}>
      <input
        type="text"
        placeholder="Search in column..."
        value={value[columnId] || ""}
        onChange={handleChange}
        className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
};
