'use client';

import { LoadingVariant, LoadingSize } from '@/types/common';
import { 
  LoadingContainer, 
  Spinner, 
  LoadingText, 
  DotsContainer, 
  Dot 
} from './Loading.styles';

interface LoadingProps {
  text?: string;
  variant?: LoadingVariant;
  size?: LoadingSize;
}

export function Loading({ 
  text = 'Loading...', 
  variant = 'spinner',
  size = 'md' 
}: LoadingProps) {
  if (variant === 'dots') {
    return (
      <LoadingContainer>
        <DotsContainer>
          <Dot $delay={0} />
          <Dot $delay={160} />
          <Dot $delay={320} />
        </DotsContainer>
        {text && <LoadingText>{text}</LoadingText>}
      </LoadingContainer>
    );
  }

  return (
    <LoadingContainer>
      <Spinner />
      {text && <LoadingText>{text}</LoadingText>}
    </LoadingContainer>
  );
}
