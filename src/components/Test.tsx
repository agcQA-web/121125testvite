import { ReactNode } from 'react';

interface TestProps {
  children?: ReactNode;
  className?: string;
}

export function Test({ children, className = '' }: TestProps) {
  return (
    <div className={className}>
      {children}
    </div>
  );
}

export default Test;
