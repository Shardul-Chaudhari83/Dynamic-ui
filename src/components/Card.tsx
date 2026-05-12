import type { HTMLAttributes, FC } from 'react';

export interface BaseCardProps extends HTMLAttributes<HTMLDivElement> {}

const CardWrapper: FC<BaseCardProps> = (props) => {
  const { className, children, ...rest } = props;
  const classes = className ? `bg-brand-surface rounded-2xl border border-brand-border shadow-lg overflow-hidden ${className}` : 'bg-brand-surface rounded-2xl border border-brand-border shadow-lg overflow-hidden';
  
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
};

const HeaderSection: FC<BaseCardProps> = ({ className, children, ...rest }) => {
  const cls = className ? `px-6 py-5 border-b border-brand-border/50 ${className}` : 'px-6 py-5 border-b border-brand-border/50';
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
};

const ContentSection: FC<BaseCardProps> = ({ className, children, ...rest }) => {
  const classes = className ? `p-6 ${className}` : 'p-6';
  return (
    <div className={classes} {...rest}>
      {children}
    </div>
  );
};

const FooterSection: FC<BaseCardProps> = ({ className, children, ...rest }) => {
  const cls = className ? `px-6 py-4 bg-black/20 border-t border-brand-border/50 ${className}` : 'px-6 py-4 bg-black/20 border-t border-brand-border/50';
  return (
    <div className={cls} {...rest}>
      {children}
    </div>
  );
};

export {
  CardWrapper as Card,
  HeaderSection as CardHeader,
  ContentSection as CardContent,
  FooterSection as CardFooter
};
