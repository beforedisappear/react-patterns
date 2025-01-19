import { ReactNode } from "react";

export const BoardLayout = ({ children }: { children: ReactNode }) => {
  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="mb-8">{children}</div>
    </div>
  );
};
