import { useState } from 'react';

export const useFormValues = () => {
  const [columnTitle, setColumnTitle] = useState('');

  const dropForm = () => {
    setColumnTitle('');
  };

  return {
    columnTitle,
    setColumnTitle,
    dropForm,
  };
};
