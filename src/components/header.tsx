import { ReactNode } from "react";

export const Header = ({ actions, search }: { actions: ReactNode; search: ReactNode }) => {
  return (
    <div className="flex justify-between items-center mb-4">
      {actions}
      <div className="w-64">{search}</div>
    </div>
  );
};
