export function HeaderLayout({
  headerActions,
  headerSearch,
}: {
  headerActions: React.ReactNode;
  headerSearch: React.ReactNode;
}) {
  return (
    <div className="flex justify-between items-center mb-4">
      {headerActions}
      {headerSearch}
    </div>
  );
}
