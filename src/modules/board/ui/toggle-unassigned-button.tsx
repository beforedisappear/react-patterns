import { FC } from "react";
import { Button } from "@/shared/ui/button.tsx";

type ToggleUnassignedButtonProps = {
  toggleShowUnassigned: () => void;
  showUnassigned: boolean;
};

export const ToggleUnassignedButton: FC<ToggleUnassignedButtonProps> = ({
  showUnassigned,
  toggleShowUnassigned,
}) => (
  <Button
    onClick={toggleShowUnassigned}
    variant={showUnassigned ? "outline" : "secondary"}
  >
    {showUnassigned ? "Hide Unassigned" : "Show Unassigned"}
  </Button>
);
