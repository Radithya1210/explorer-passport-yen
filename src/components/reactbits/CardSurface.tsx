import type { CSSProperties, ReactNode } from 'react';

interface CardSurfaceProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
  minHeight?: number;
  variant?: 'default' | 'gray' | 'yellow' | 'pink';
  style?: CSSProperties;
}

export const CardSurface = ({ children, className = '', contentClassName = '', minHeight, style }: CardSurfaceProps) => (
  <div className={`yen-card ${className}`.trim()} style={{ ...(minHeight === undefined ? {} : { minHeight: `${minHeight / 16}rem` }), ...style }}>
    <div className={contentClassName}>{children}</div>
  </div>
);
