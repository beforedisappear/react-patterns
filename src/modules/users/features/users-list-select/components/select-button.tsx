export function SelectButton({
  selectedValue,
  isOpen,
  onClick,
}: {
  selectedValue: string;
  isOpen: boolean;
  onClick: () => void;
}) {
  return (
    <div
      className="border rounded p-2 cursor-pointer flex justify-between items-center"
      onClick={onClick}
    >
      <span>{selectedValue}</span>
      <svg
        className={`w-4 h-4 transition-transform ${isOpen ? "rotate-180" : ""}`}
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2}
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </div>
  );
}
