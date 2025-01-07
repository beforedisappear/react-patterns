import { useState } from 'react';

export const useFormValues = () => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState('');

  const dropForm = () => {
    setEmail('');
    setRole('');
    setName('');
  };

  return {
    name,
    email,
    role,
    setRole,
    setEmail,
    setName,
    dropForm,
  };
};
