import styled from 'styled-components';

export const FeedContainer = styled.main`
  max-width: 100%;
  min-height: 50vh;
  font-family:  ${({ theme }) => theme.fonts.secondary};
`;

export const FeedHeader = styled.header`
  margin-bottom: ${({ theme }) => theme.spacing.lg};
`;

export const FeedContent = styled.div`
  background-color: ${({ theme }) => theme.colors.innerBg};
  border-radius: ${({ theme }) => theme.borderRadius.xl};
  border: 1px solid ${({ theme }) => theme.colors.border};
`;

export const FeedTitle = styled.h1`
  font-size: ${({ theme }) => theme.fontSizes.xxl};
  font-weight: 700;
  color: ${({ theme }) => theme.colors.text};
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  text-align: left;
  
`;

export const FeedSubtitle = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.md};
  color: ${({ theme }) => theme.colors.textMuted};
  text-align: center;
  margin: 0;
`;

export const PostsList = styled.section`
  display: flex;
  flex-direction: column;
`;

export const ErrorMessage = styled.div`
  background-color: ${({ theme }) => theme.colors.danger}10;
  border: 1px solid ${({ theme }) => theme.colors.danger}20;
  color: ${({ theme }) => theme.colors.danger};
  padding: ${({ theme }) => theme.spacing.md};
  border-radius: ${({ theme }) => theme.borderRadius.md};
  margin-bottom: ${({ theme }) => theme.spacing.lg};
  text-align: center;
  font-weight: 500;
`;

export const EmptyState = styled.div`
  text-align: center;
  padding: ${({ theme }) => theme.spacing.xl};
  color: ${({ theme }) => theme.colors.textMuted};
`;

export const EmptyStateIcon = styled.div`
  font-size: ${({ theme }) => theme.fontSizes.xxxl};
  margin-bottom: ${({ theme }) => theme.spacing.sm};
  color: ${({ theme }) => theme.colors.warning}
`;

export const EmptyStateTitle = styled.h3`
  font-size: ${({ theme }) => theme.fontSizes.lg};
  font-weight: 600;
  margin: 0 0 ${({ theme }) => theme.spacing.sm} 0;
  color: ${({ theme }) => theme.colors.text};
`;

export const EmptyStateText = styled.p`
  font-size: ${({ theme }) => theme.fontSizes.sm};
  margin: 0;
  max-width: 400px;
  margin: 0 auto;
`;

export const LoadMoreContainer = styled.div`
  display: flex;
  justify-content: center;
  margin-bottom: ${({ theme }) => theme.spacing.md};
`;
