import { ReactNode } from "react";

export const Layout = ({
  columns,
  actions,
  modals,
}: {
  columns: ReactNode;
  actions: ReactNode;
  modals: ReactNode;
}) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">{actions}</div>

        <div className="flex gap-4 overflow-x-auto">{columns}</div>

        {modals}
      </div>
    </div>
  );
};
