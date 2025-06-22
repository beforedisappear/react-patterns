export function UserTable({
  tableHeader,
  tableBody,
}: {
  tableHeader: React.ReactNode;
  tableBody: React.ReactNode;
}) {
  return (
    <table className="min-w-full">
      {tableHeader}
      {tableBody}
    </table>
  );
}
