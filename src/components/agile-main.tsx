export function AgileMain({
  children,
  columnsDraggable,
  columnUnassigned,
}: {
  children?: React.ReactNode;
  columnsDraggable: React.ReactNode;
  columnUnassigned: React.ReactNode;
}) {
  return (
    <div className="flex gap-4 overflow-x-auto">
      {columnsDraggable} {columnUnassigned} {children}
    </div>
  );
}
