export function SelectLayout({
  selectAction,
  selectDropdown,
}: {
  selectAction: React.ReactNode;
  selectDropdown: React.ReactNode;
}) {
  return (
    <div className="relative">
      {selectAction}
      {selectDropdown}
    </div>
  );
}
