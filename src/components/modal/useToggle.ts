import { useState } from "react";

export default function useToggle() {
  const [isOpen, setIsOpen] = useState(false);

  return [isOpen, setIsOpen];
}