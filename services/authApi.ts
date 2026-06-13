import axios from 'axios';
import { API_BASE_URL } from '../constants/api';

const api = axios.create({ baseURL: API_BASE_URL });

export interface AuthResponse {
  token: string;
  user: {
    _id: string | number;
    username: string;
    email: string;
  };
}

export const registerUser = (data: { username: string; email: string; password: string }) =>
  api.post<AuthResponse>('/auth/register', data);

export const loginUser = (data: { email: string; password: string }) =>
  api.post<AuthResponse>('/auth/login', data);

export const getCurrentUser = (token: string) =>
  api.get('/auth/me', { headers: { Authorization: `Bearer ${token}` } });
