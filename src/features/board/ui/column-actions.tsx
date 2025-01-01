import { FC } from "react";
import { Button } from "@/shared/ui/button";

export const EditColumnButton: FC<{ onClick: () => void }> = ({ onClick }) => (
  <Button onClick={onClick} variant={"flat-neutral"}>
    Edit
  </Button>
);

export const DeleteColumnButton: FC<{ onClick: () => void }> = ({
  onClick,
}) => (
  <Button onClick={onClick} variant={"flat-destructive"}>
    Delete
  </Button>
);
