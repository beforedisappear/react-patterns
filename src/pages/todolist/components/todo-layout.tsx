import { ReactNode } from "react";

export function TodoLayout({
  columnManager,
  columns,
  unasignedColumn,
}: {
  columnManager: ReactNode;
  columns: ReactNode;
  unasignedColumn: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {columnManager}

        <div className="flex gap-4 overflow-x-auto">
          {columns}
          {unasignedColumn}
        </div>
      </div>
    </div>
  );
}
