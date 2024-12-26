import { FC, SelectHTMLAttributes } from "react";
import { Label, Select } from "@/shared/ui/form";
import { Column } from "../domain.ts";

type ColumnSelectProps = SelectHTMLAttributes<HTMLSelectElement> & {
  columns: Column[];
};

export const ColumnSelect: FC<ColumnSelectProps> = ({
  columns,
  className,
  ...restProps
}) => (
  <div className={className}>
    <Label>Column</Label>
    <Select {...restProps}>
      <option value="">No Column</option>
      {columns.map((column) => (
        <option key={column.id} value={column.id}>
          {column.title}
        </option>
      ))}
    </Select>
  </div>
);
