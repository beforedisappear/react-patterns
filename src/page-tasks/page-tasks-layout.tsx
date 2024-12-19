import { PropsWithChildren, ReactNode } from "react";

interface Props {
  head: ReactNode;
}

export function PageTasksLayout({ head, children }: PropsWithChildren<Props>) {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">
        {head}
        <div className="flex gap-4 overflow-x-auto">{children}</div>
      </div>
    </div>
  );
}
