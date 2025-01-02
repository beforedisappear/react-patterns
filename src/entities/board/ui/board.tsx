import { cn } from '@/shared/lib';

import { ReactNode } from 'react';

type Props = {
  className?: string;
  header: ReactNode;
  columns: ReactNode;
  modals: ReactNode;
};

export const Board = (props: Props) => {
  const { className, header, columns, modals } = props;
  return (
    <div className={cn('min-h-screen bg-gray-100 p-8', className)}>
      <div className="mb-8">
        {header}
        <div className="flex gap-4 overflow-x-auto">{columns}</div>
      </div>
      {modals}
    </div>
  );
};
