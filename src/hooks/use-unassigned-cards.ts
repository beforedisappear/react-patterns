import { useState } from 'react';

export function useUnassignedCards() {
  const [showUnassigned, setShowUnassigned] = useState<boolean>(() => {
    const saved = localStorage.getItem('showUnassigned');
    return saved ? JSON.parse(saved) : false;
  });

  const handleShowUnassigned = () => {
    setShowUnassigned((prev) => !prev);
    localStorage.setItem('showUnassigned', JSON.stringify(!showUnassigned));
  };

  return {
    showUnassigned,
    handleShowUnassigned,
  };
}
