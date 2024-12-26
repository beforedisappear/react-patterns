import { FC, ReactNode } from "react";

type BoardLayoutProps = {
  actions: ReactNode;
  search: ReactNode;
  children: ReactNode;
};

export const BoardLayout: FC<BoardLayoutProps> = ({
  children,
  search,
  actions,
}) => (
  <div className="min-h-screen bg-gray-100 p-8">
    <div className="mb-8">
      <div className="flex justify-between items-center mb-4">
        <div className="flex gap-4 items-center">{actions}</div>
        <div className="w-64">{search}</div>
      </div>
      <div className="flex gap-4 overflow-x-auto">{children}</div>
    </div>
  </div>
);
