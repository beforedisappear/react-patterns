
import React from 'react';

type Props =  {
  children: React.ReactNode;
}
export const Layout= ({ children }: Props) => (
  <div className="min-h-screen w-400 bg-gray-100 p-8">
    <div className="mb-8">
      {children}
    </div>
  </div>
);
