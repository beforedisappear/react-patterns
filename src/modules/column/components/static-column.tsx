export function StaticColumn({
  title,
  cards,
}: {
  title: string;
  cards: React.ReactNode;
}) {
  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">{title}</h2>
      </div>
      {cards}
    </div>
  );
}
