import type { FC, PropsWithChildren } from "react";

import { Header } from "./header";
import { Outlet } from "react-router-dom";

import styles from "./layout.module.css";

export const Layout = () => {
  return (
    <div>
      <Header />
      <main className={styles.mainContent}>
        <Outlet />
      </main>
    </div>
  );
};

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
