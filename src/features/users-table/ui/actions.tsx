import { FC } from "react";
import { Button } from "@/shared/ui/button.tsx";

export const AddUserAction: FC<{ onClick: () => void }> = (props) => (
  <Button variant="primary" {...props}>
    Add User
  </Button>
);

export const EditUserAction: FC<{ onClick: () => void }> = (props) => (
  <Button variant="flat-neutral" {...props}>
    Edit
  </Button>
);

export const DeleteUserAction: FC<{ onClick: () => void }> = (props) => (
  <Button variant="flat-destructive" {...props}>
    Delete
  </Button>
);
