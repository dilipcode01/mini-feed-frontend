'use client';

import { useState } from 'react';
import { ButtonContainer, LikeBtn, DislikeBtn, Count, Icon } from './LikeButton.styles';

interface LikeButtonProps {
  likes: number;
  dislikes: number;
  onLike: () => Promise<void>;
  onDislike: () => Promise<void>;
  disabled?: boolean;
}

export function LikeButton({
  likes,
  dislikes,
  onLike,
  onDislike,
  disabled = false,
}: LikeButtonProps) {
  const [isLiking, setIsLiking] = useState(false);
  const [isDisliking, setIsDisliking] = useState(false);

  const handleLike = async () => {
    if (isLiking || isDisliking) return;
    
    setIsLiking(true);
    try {
      await onLike();
    } catch (error) {
      console.error('Failed to like post:', error);
    } finally {
      setIsLiking(false);
    }
  };

  const handleDislike = async () => {
    if (isLiking || isDisliking) return;
    
    setIsDisliking(true);
    try {
      await onDislike();
    } catch (error) {
      console.error('Failed to dislike post:', error);
    } finally {
      setIsDisliking(false);
    }
  };

  return (
    <ButtonContainer>
      <LikeBtn 
        size="sm" 
        onClick={handleLike} 
        disabled={disabled || isLiking || isDisliking}
      >
        <Icon><i className="fa-regular fa-thumbs-up"></i></Icon>
        <Count>{likes}</Count>
      </LikeBtn>
      
      <DislikeBtn 
        size="sm" 
        onClick={handleDislike} 
        disabled={disabled || isLiking || isDisliking}
      >
          <Icon><i className="fa-regular fa-thumbs-down"></i></Icon>
        <Count>{dislikes}</Count>
      </DislikeBtn>
    </ButtonContainer>
  );
}
