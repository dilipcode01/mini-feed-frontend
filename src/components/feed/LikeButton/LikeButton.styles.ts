import styled from "styled-components";
import { Button } from "@/components/common";

export const ButtonContainer = styled.div`
  display: flex;
  gap: ${({ theme }) => theme.spacing.sm};
  align-items: center;
`;

export const LikeBtn = styled(Button)`
  background-color: transparent;
  color: ${({ theme }) => theme.colors.like};
  border: 1px solid ${({ theme }) => theme.colors.like}40;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.like}10;
    border-color: ${({ theme }) => theme.colors.like};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.like}20;
    transform: translateY(0);
  }
`;

export const DislikeBtn = styled(Button)`
  background-color: transparent;
  color: ${({ theme }) => theme.colors.dislike};
  border: 1px solid ${({ theme }) => theme.colors.dislike}40;

  &:hover:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.dislike}10;
    border-color: ${({ theme }) => theme.colors.dislike};
    transform: translateY(-1px);
  }

  &:active:not(:disabled) {
    background-color: ${({ theme }) => theme.colors.dislike}20;
    transform: translateY(0);
  }
`;

export const Count = styled.span`
  font-weight: 600;
  min-width: 20px;
  text-align: center;
  font-size: ${({ theme }) => theme.fontSizes.sm};
`;

export const Icon = styled.span`
  font-size: ${({ theme }) => theme.fontSizes.md};
`;
