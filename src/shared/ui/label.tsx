import { cn } from '../lib';
import { ComponentProps } from 'react';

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
