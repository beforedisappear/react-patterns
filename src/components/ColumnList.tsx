import React from 'react';

type Props = {
  children: React.ReactNode;
}

export const ColumnList = ({ children }: Props) => (

  <div className="flex gap-4 overflow-x-auto">
    {children}
  </div>
)

export default ColumnList
