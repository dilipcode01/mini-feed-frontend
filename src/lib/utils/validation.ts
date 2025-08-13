export const validatePostContent = (content: string): string | null => {
  if (!content || content.trim().length === 0) {
    return 'Content is required';
  }
  
  if (content.length > 280) {
    return 'Content must be 280 characters or less';
  }
  
  return null;
};

export const validateCommentContent = (content: string): string | null => {
  if (!content || content.trim().length === 0) {
    return 'Comment is required';
  }
  
  if (content.length > 500) {
    return 'Comment must be 500 characters or less';
  }
  
  return null;
};

export const validateEmail = (email: string): string | null => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  
  if (!email) {
    return 'Email is required';
  }
  
  if (!emailRegex.test(email)) {
    return 'Please enter a valid email address';
  }
  
  return null;
};
