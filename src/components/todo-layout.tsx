import { ReactNode } from "react";

export function TodoLayout({
  columnManager,
  children,
}: {
  columnManager: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {columnManager}

        <div className="flex gap-4 overflow-x-auto">{children}</div>
      </div>
    </div>
  );
}
