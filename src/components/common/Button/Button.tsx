'use client';

import { forwardRef } from 'react';
import { ButtonVariant, ButtonSize } from '@/types/common';
import { StyledButton, LoadingSpinner } from './Button.styles';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  loading?: boolean;
  children: React.ReactNode;
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    children, 
    loading = false, 
    disabled = false, 
    variant = 'primary', 
    size = 'md', 
    fullWidth = false,
    ...props 
  }, ref) => {
    return (
      <StyledButton 
        ref={ref} 
        disabled={disabled || loading} 
        $variant={variant}
        $size={size}
        $fullWidth={fullWidth}
        $loading={loading}
        {...props}
      >
        {loading && <LoadingSpinner />}
        {children}
      </StyledButton>
    );
  }
);

Button.displayName = 'Button';
