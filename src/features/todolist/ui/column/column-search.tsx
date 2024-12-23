type Props = {
  value: Record<string, string>;
  setValue: (value: Record<string, string>) => void;
  columnId: string;
  className?: string;
};

export const ColumnSearch = (props: Props) => {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const newValue = {
      ...props.value,
      [props.columnId]: e.target.value,
    };
    props.setValue(newValue);
  };
  return (
    <div className={props.className}>
      <input
        type="text"
        placeholder="Search in column..."
        value={props.value[props.columnId] || ""}
        onChange={handleChange}
        className="w-full px-3 py-1 text-sm border rounded focus:outline-none focus:ring-1 focus:ring-blue-500"
      />
    </div>
  );
};
