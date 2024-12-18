import { ReactNode } from "react";

interface Props {
  title: string;
  children: ReactNode;
  dragHandle?: ReactNode;
  actions?: ReactNode;
  search?: ReactNode;
}

export const TaskColumn = ({
  children,
  dragHandle,
  title,
  actions,
  search,
}: Props) => {
  return (
    <>
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          {dragHandle && (
            <div className="cursor-grab active:cursor-grabbing">
              {dragHandle}
            </div>
          )}
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        {actions && <div className="flex gap-2">{actions}</div>}
      </div>
      {search && <div className="mb-4">{search}</div>}
      {children}
    </>
  );
};
