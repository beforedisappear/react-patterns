import { DragHandle } from "../shared/drag-handle.tsx";
import { HTMLAttributes, ReactNode, useState } from "react";

export const ColumnView = ({
  additionalActions,
  cards,
  actions,
  isDraggedColumn,
  title,
  renderSearch,
  ...rest
}: {
  title: string;
  additionalActions?: ReactNode;
  cards: ReactNode;
  actions?: ReactNode;
  renderSearch?: (
    onSearch: (value: string) => void,
    value: string,
  ) => ReactNode;
  isDraggedColumn?: boolean;
} & HTMLAttributes<HTMLElement>) => {
  const [search, setSeartch] = useState("");

  const handleSearch = (value: string) => {
    setSeartch(value);
  };
  return (
    <div
      className={`bg-white rounded-lg shadow-md p-4 min-w-[300px] ${
        isDraggedColumn ? "border-2 border-blue-500" : ""
      }`}
      {...rest}
    >
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <div className="cursor-grab active:cursor-grabbing">
            <DragHandle />
          </div>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <div className={"flex gap-2"}>{actions}</div>
      </div>
      <div className="mb-4">{renderSearch?.(handleSearch, search)}</div>
      {cards}
      {additionalActions}
    </div>
  );
};
