import { forwardRef } from 'react';
import { FormFieldProps } from '@/types/common';
import { InputContainer, Label, StyledInput, ErrorText } from './Input.styles';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement>, FormFieldProps {
  fullWidth?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, error, fullWidth = false, required = false, ...props }, ref) => {
    return (
      <InputContainer $fullWidth={fullWidth}>
        {label && (
          <Label>
            {label}
            {required && <span style={{ color: 'red' }}> *</span>}
          </Label>
        )}
        <StyledInput 
          ref={ref} 
          $hasError={!!error} 
          $fullWidth={fullWidth}
          {...props} 
        />
        {error && <ErrorText>{error}</ErrorText>}
      </InputContainer>
    );
  }
);

Input.displayName = 'Input';
