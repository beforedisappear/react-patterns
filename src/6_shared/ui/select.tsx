import { cn } from '../lib';
import { ComponentProps } from 'react';

export type SelectProps<T extends string> = Omit<ComponentProps<'select'>, 'value' | 'onChange'> & {
  className?: string;
  value?: T;
  onChange?: (v: T) => void;
};

export const Select = <T extends string>(props: SelectProps<T>) => {
  const { className, value, onChange, ...rest } = props;
  return (
    <select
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

const Option = (props: ComponentProps<'option'>) => {
  return <option {...props} />;
};

Select.Option = Option;
