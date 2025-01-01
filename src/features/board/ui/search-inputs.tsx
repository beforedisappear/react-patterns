import { FC, InputHTMLAttributes } from "react";
import { SearchInput } from "@/shared/ui/search-input";

export const BoardSearchInput: FC<
  Omit<InputHTMLAttributes<HTMLInputElement>, "size">
> = (props) => {
  return <SearchInput size={"md"} placeholder={"Search cards..."} {...props} />;
};

export const ColumnSearchInput: FC<
  Omit<InputHTMLAttributes<HTMLInputElement>, "size">
> = (props) => {
  return (
    <SearchInput
      size={"sm"}
      placeholder={"Search in column......"}
      {...props}
    />
  );
};
