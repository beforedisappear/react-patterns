import { HTMLAttributes } from "react";

export const CardList = ({
  children,
  isEmpty = false,
  isDraggingCard = false,
  ...restProps
}: {
  children: React.ReactNode;
  isEmpty?: boolean;
  isDraggingCard?: boolean;
} & HTMLAttributes<HTMLDivElement>) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        isEmpty && isDraggingCard
          ? "border-2 border-dashed border-red-700 rounded-lg p-2"
          : ""
      }`}
      {...restProps}
    >
      {children}
    </div>
  );
};
