export const API_ENDPOINTS = {

  LOGIN: '/auth/login',
  POSTS: '/posts',
  POST_BY_ID: (id: string) => `/posts/${id}`,
  POST_LIKES: (id: string) => `/posts/${id}/likes`,
  
  POST_COMMENTS: (postId: string) => `/comment/${postId}/comments`,
  
} as const;
