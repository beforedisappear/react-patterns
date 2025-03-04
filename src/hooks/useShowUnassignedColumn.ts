import { useState } from 'react';

export function useShowUnassignedColumn() {
  const [showUnassigned, setShowUnassigned] = useState(() => {
    const saved = localStorage.getItem('showUnassigned');
    return saved ? JSON.parse(saved) : false;
  });

  const onShowUnassigned = (value: boolean) => {
    setShowUnassigned(value);
    localStorage.setItem('showUnassigned', JSON.stringify(value));
  };

  return { showUnassigned, onShowUnassigned };
}
