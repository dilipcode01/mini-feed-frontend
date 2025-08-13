export interface User {
  id: string;
  email: string;
  name: string;
}

export interface LoginRequest {
  email: string;
}

export interface LoginResponse {
  user: User;
  token: string;
}
