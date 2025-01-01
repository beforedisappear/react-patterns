import { ComponentProps } from 'react';
import { cn } from '../lib';

export type InputProps<T extends string> = Omit<
  ComponentProps<'input'>,
  'value' | 'onChange'
> & {
  className?: string;
  onChange?: (value: T) => void;
  value?: T;
};

export const Input = <T extends string>(props: InputProps<T>) => {
  const { className, value, onChange, ...rest } = props;
  return (
    <input
      value={value}
      onChange={(e) => onChange?.(e.target.value as T)}
      className={cn(
        'mt-1 block w-full rounded-md border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-blue-500',
        className
      )}
      {...rest}
    />
  );
};
