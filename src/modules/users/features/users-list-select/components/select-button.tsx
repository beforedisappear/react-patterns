export function SelectButton({
  selectedValue,
  icon,
  onClick,
}: {
  selectedValue: string;
  icon: React.ReactNode;
  onClick: () => void;
}) {
  return (
    <div
      className="border rounded p-2 cursor-pointer flex justify-between items-center"
      onClick={onClick}
    >
      <span>{selectedValue}</span>
      {icon}
    </div>
  );
}
