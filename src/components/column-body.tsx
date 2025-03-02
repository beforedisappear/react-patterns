import { ReactNode } from 'react';

export const ColumnBody = ({
  children,
  isDraggedCard,
  onCardDragOver,
  onCardDrop,
}: {
  isDraggedCard: boolean;
  onCardDragOver:  (e: React.DragEvent) => void;
  onCardDrop: (e: React.DragEvent) => void;
  children: ReactNode;
}) => {
  return (
    <div
      className={`space-y-2 min-h-[50px] ${
        isDraggedCard ? 'border-2 border-dashed border-gray-300 rounded-lg p-2' : ''
      }`}
      onDragOver={onCardDragOver}
      onDrop={onCardDrop}
    >
      {children}
    </div>
  );
};
