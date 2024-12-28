import { FC, ReactNode } from "react";
import {
  Table as TableView,
  TableBody,
  TableCell,
  TableHead,
  TableHeadCell,
  TableHeadRow,
  TableRow,
} from "@/shared/ui/table";

type TableProps = {
  rows: ReactNode;
};

export const UsersTable: FC<TableProps> = ({ rows }) => (
  <TableView>
    <TableHead>
      <TableHeadRow>
        <TableHeadCell>Name</TableHeadCell>
        <TableHeadCell>Email</TableHeadCell>
        <TableHeadCell>Role</TableHeadCell>
        <TableHeadCell>Actions</TableHeadCell>
      </TableHeadRow>
    </TableHead>
    <TableBody>{rows}</TableBody>
  </TableView>
);

type UserTableRowProps = {
  user: {
    name: string;
    email: string;
    role: string;
  };
  actions: ReactNode;
};

export const UserTableRow: FC<UserTableRowProps> = ({ user, actions }) => (
  <TableRow>
    <TableCell>{user.name}</TableCell>
    <TableCell>{user.email}</TableCell>
    <TableCell>{user.role}</TableCell>
    <TableCell>
      <div className="flex gap-2">{actions}</div>
    </TableCell>
  </TableRow>
);
