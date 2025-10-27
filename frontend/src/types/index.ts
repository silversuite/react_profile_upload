export interface User {
  _id: string;
  username: string;
  email: string;
  bio?: string;
  profilePicture?: string;
}

export interface UserFile {
  _id: string;
  filename: string;
  originalname: string;
  path: string;
  size: number;
  uploadDate: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginData {
  email: string;
  password: string;
}

export interface RegisterData extends LoginData {
  username: string;
}