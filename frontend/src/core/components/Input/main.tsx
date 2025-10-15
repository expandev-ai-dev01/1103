import { clsx } from 'clsx';
import type { InputProps } from './types';
import { inputVariants } from './variants';

/**
 * @component Input
 * @summary Reusable input component with validation states
 * @domain core
 * @type ui-component
 * @category form
 */
export const Input = ({ label, error, helperText, className, ...props }: InputProps) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-sm font-medium text-gray-700 mb-1">
          {label}
          {props.required && <span className="text-danger-500 ml-1">*</span>}
        </label>
      )}
      <input
        className={clsx(
          inputVariants.base,
          error ? inputVariants.error : inputVariants.default,
          className
        )}
        {...props}
      />
      {error && <p className="mt-1 text-sm text-danger-600">{error}</p>}
      {helperText && !error && <p className="mt-1 text-sm text-gray-500">{helperText}</p>}
    </div>
  );
};
