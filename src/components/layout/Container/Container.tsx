'use client';

import { BaseComponentProps } from '@/types/common';
import { StyledContainer } from './Container.styles';

interface ContainerProps extends BaseComponentProps {}

export function Container({ children, className }: ContainerProps) {
  return (
    <StyledContainer className={className}>
      {children}
    </StyledContainer>
  );
}
