import React from 'react';

interface CustomInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = React.forwardRef<HTMLInputElement, CustomInputProps>(
  function InputComponent({ className = '', label, error, id, ...rest }, ref) {
    const fallbackId = React.useId();
    const finalId = id !== undefined ? id : fallbackId;

    let inputClasses = "flex h-11 w-full rounded-lg border bg-black/20 px-4 py-2 text-sm text-brand-text transition-colors duration-200 placeholder:text-brand-text-muted/50 focus:outline-none focus:ring-2 focus:ring-brand-primary focus:border-transparent disabled:cursor-not-allowed disabled:opacity-50 ";
    
    if (error) {
      inputClasses += 'border-red-500 focus:ring-red-500 ';
    } else {
      inputClasses += 'border-brand-border ';
    }
    
    inputClasses += className;

    return (
      <div className="flex flex-col gap-1.5 w-full">
        {label ? (
          <label htmlFor={finalId} className="text-sm font-medium text-brand-text-muted">
            {label}
          </label>
        ) : null}
        
        <input
          id={finalId}
          ref={ref}
          className={inputClasses.trim()}
          {...rest}
        />
        
        {error ? (
          <span className="text-xs text-red-500 font-medium">{error}</span>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';

export { Input };
