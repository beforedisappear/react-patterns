import { FC, PropsWithChildren } from "react";
import { cn } from "@/shared/lib/css.ts";

export const Table: FC<PropsWithChildren & { className?: string }> = ({
  children,
  className,
  ...restProps
}) => (
  <div className={cn("bg-white shadow-md rounded", className)} {...restProps}>
    <table className="min-w-full">{children}</table>
  </div>
);

export const TableHead: FC<PropsWithChildren> = ({ children }) => (
  <thead>{children}</thead>
);

export const TableHeadRow: FC<PropsWithChildren & { className?: string }> = ({
  children,
  className,
  ...restProps
}) => (
  <tr className={cn("bg-gray-100", className)} {...restProps}>
    {children}
  </tr>
);

export const TableHeadCell: FC<PropsWithChildren & { className?: string }> = ({
  children,
  className,
  ...restProps
}) => (
  <th className={cn("px-6 py-3 text-left", className)} {...restProps}>
    {children}
  </th>
);

export const TableBody: FC<PropsWithChildren> = ({ children }) => (
  <tbody>{children}</tbody>
);

export const TableRow: FC<PropsWithChildren & { className?: string }> = ({
  children,
  className,
  ...restProps
}) => (
  <tr className={cn("border-t", className)} {...restProps}>
    {children}
  </tr>
);

export const TableCell: FC<PropsWithChildren & { className?: string }> = ({
  children,
  className,
  ...restProps
}) => (
  <td className={cn("px-6 py-4", className)} {...restProps}>
    {children}
  </td>
);
