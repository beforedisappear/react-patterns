import { cn } from '../lib';
import { ComponentProps } from 'react';

type BtnVar =
  | 'primary'
  | 'secondary'
  | 'ghost-secondary'
  | 'ghost-destructive'
  | 'outline';

export type ButtonProps = {
  className?: string;
  variant?: BtnVar;
} & ComponentProps<'button'>;

export const Button = (props: ButtonProps) => {
  const { className, variant = 'primary', type = 'button', ...rest } = props;

  return (
    <button
      type={type}
      className={cn(
        'text-sm font-medium rounded-md',
        {
          secondary: 'px-4 py-2 text-gray-700 bg-gray-100 hover:bg-gray-200',
          primary: 'px-4 py-2 text-white bg-blue-500 hover:bg-blue-600',
          'ghost-destructive': 'text-red-600 hover:text-red-800 text-sm',
          'ghost-secondary': 'text-gray-600 hover:text-gray-800 text-sm',
          outline:
            'px-4 py-2 border bg-white text-gray-700 border-gray-300 hover:bg-gray-100',
        }[variant],
        className
      )}
      {...rest}
    />
  );
};
