import { Link, useLocation } from 'react-router-dom';
import type { FC, PropsWithChildren, ReactNode, SetStateAction } from "react";

import { DragHandle } from "@/shared";

import styles from "./header.module.css";

export const Header = () => {
  const location = useLocation();

  return (
    <header className={styles.header}>
      <div className={styles.headerContent}>
        <h1 className={styles.headerTitle}>Anti-patterns</h1>
        <nav className={styles.headerNav}>
          <Link
            to="/board"
            className={`${styles.navLink} ${location.pathname === "/board" ? styles.active : ""}`}
          >
            Board
          </Link>
          <Link
            to="/users"
            className={`${styles.navLink} ${location.pathname === "/users" ? styles.active : ""}`}
          >
            Users
          </Link>
        </nav>
      </div>
    </header>
  );
};

export const H2Header: FC<PropsWithChildren> = ({ children }) => (
  <h2 className="text-lg font-semibold">{children}</h2>
);

export const AppHeader: FC<AppHeaderProps> = ({
  actions,
  searchQuery,
  setSearchQuery,
}) => (
  <div className="flex justify-between items-center mb-4">
    <div className="flex gap-4 items-center">{actions}</div>
    <div className="w-64">
      <input
        type="text"
        placeholder="Search cards..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        className="w-full px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
      />
    </div>
  </div>
);

type AppHeaderProps = {
  actions: ReactNode;
  searchQuery: string;
  setSearchQuery: (value: SetStateAction<string>) => void;
};

export const ColumnHeader: FC<ColumnHeaderProps> = ({ title, actions }) => (
  <>
    <div className="flex items-center gap-2">
      <div className="cursor-grab active:cursor-grabbing">
        <DragHandle />
      </div>
      {title}
    </div>
    <div className="flex gap-2">{actions}</div>
  </>
);

type ColumnHeaderProps = {
  title: ReactNode;
  actions: ReactNode;
};

export const UsersHeader: FC<UsersHeaderProps> = ({
  addUser,
  searchQuery,
  setSearchQuery,
}) => (
  <div className="flex justify-between items-center mb-4">
    <input
      type="text"
      placeholder="Search users..."
      className="p-2 border rounded"
      value={searchQuery}
      onChange={(e) => setSearchQuery(e.target.value)}
    />
    <button
      className="bg-blue-500 text-white px-4 py-2 rounded"
      onClick={addUser}
    >
      Add User
    </button>
  </div>
);

type UsersHeaderProps = {
  addUser: () => void;
  searchQuery: string;
  setSearchQuery: (value: SetStateAction<string>) => void;
};
