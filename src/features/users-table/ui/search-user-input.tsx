import { FC, InputHTMLAttributes } from "react";
import { SearchInput } from "@/shared/ui/search-input.tsx";

export const SearchUserInput: FC<
  Omit<InputHTMLAttributes<HTMLInputElement>, "size">
> = (props) => (
  <SearchInput
    size="md"
    className="w-auto"
    placeholder="Search users..."
    {...props}
  />
);
