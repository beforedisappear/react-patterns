import type { FC, PropsWithChildren } from "react";

export const AppLayot: FC<PropsWithChildren> = ({ children }) => (
  <div className="min-h-screen bg-gray-100 p-8">
    <div className="mb-8">{children}</div>
  </div>
);

export const ColumnsWrapper: FC<PropsWithChildren> = ({ children }) => (
  <div className="flex gap-4 overflow-x-auto">{children}</div>
);

export const UsersLayout: FC<PropsWithChildren> = ({ children }) => (
  <div className="container mx-auto p-4">{children}</div>
);
