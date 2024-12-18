import { ReactNode } from "react";

interface Props {
  children: ReactNode;
}

export function ColumnBodyUnsigned(props: Props) {
  const { children } = props;

  return (
    <div className="bg-white rounded-lg shadow-md p-4 min-w-[300px]">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold">Unassigned Cards</h2>
      </div>
      <div className="space-y-2">{children}</div>
    </div>
  );
}
