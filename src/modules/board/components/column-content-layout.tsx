export function ColumnContentLayout({
  isEmptyDropContent,
  onDragOver,
  onDrop,
  children,
}: {
  isEmptyDropContent: boolean;
  onDragOver: () => void;
  onDrop: () => void;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        isEmptyDropContent
          ? "border-2 border-dashed border-gray-300 rounded-lg p-2"
          : ""
      }`}
      onDragOver={onDragOver}
      onDrop={onDrop}
    >
      {children}
    </div>
  );
}
