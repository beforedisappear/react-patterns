import { cn } from '@/shared/lib';

import { ReactNode } from 'react';

type Props = {
  className?: string;
  header: ReactNode;
  columns: ReactNode;
};

export const BoardLayout = (props: Props) => {
  const { className, header, columns } = props;
  return (
    <div className={cn('min-h-screen bg-gray-100 p-8', className)}>
      <div className="mb-8">
        {header}
        <div className="flex gap-4 overflow-x-auto">{columns}</div>
      </div>
    </div>
  );
};
