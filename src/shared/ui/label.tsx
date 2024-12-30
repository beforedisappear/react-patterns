import { ComponentProps } from 'react';
import { cn } from '../lib';

type Props = {
  className?: string;
} & ComponentProps<'label'>;

export const Label = (props: Props) => {
  const { className, ...rest } = props;
  return (
    <label
      className={cn('block text-sm font-medium text-gray-700', className)}
      {...rest}
    />
  );
};
