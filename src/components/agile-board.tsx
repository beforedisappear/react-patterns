export function AgileBoard({
  header,
  main,
  modalColumn,
  modalCard,
}: {
  header: React.ReactNode;
  main: React.ReactNode;
  modalColumn: React.ReactNode;
  modalCard: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {header} {main} {modalColumn} {modalCard}
      </div>
    </div>
  );
}
