import * as React from 'react';

export interface BtnProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
}

const ButtonComponent: React.FC<BtnProps> = ({
  className,
  variant,
  size,
  ...otherProps
}) => {
  const currentVariant = variant ? variant : 'primary';
  const currentSize = size ? size : 'md';

  let computedClasses = 'inline-flex items-center justify-center font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-brand-primary disabled:opacity-50 disabled:pointer-events-none';

  if (currentVariant === 'primary') {
    computedClasses += ' bg-brand-primary text-white hover:bg-brand-primary-hover shadow-md shadow-brand-primary/20 hover:shadow-lg hover:shadow-brand-primary/30';
  } else if (currentVariant === 'secondary') {
    computedClasses += ' bg-brand-secondary text-white hover:bg-brand-secondary-hover shadow-md shadow-brand-secondary/20 hover:shadow-lg hover:shadow-brand-secondary/30';
  } else if (currentVariant === 'outline') {
    computedClasses += ' border-2 border-brand-border text-brand-text hover:bg-white/5 hover:border-brand-primary/50';
  }

  if (currentSize === 'sm') {
    computedClasses += ' h-9 px-3 text-sm';
  } else if (currentSize === 'md') {
    computedClasses += ' h-11 px-6 text-base';
  } else if (currentSize === 'lg') {
    computedClasses += ' h-12 px-8 text-lg';
  }

  if (className) {
    computedClasses += ` ${className}`;
  }

  return (
    <button
      className={computedClasses}
      {...otherProps}
    />
  );
};

export { ButtonComponent as Button };
