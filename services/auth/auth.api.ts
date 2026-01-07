import { backendClient } from '../client';
import { API_ROUTES } from '@/constants/api';
import { User } from '@/context/auth/auth.types';
import * as SecureStore from 'expo-secure-store';

export interface LoginResponse {
  message: string;
  user: {
    id: string;
    firstName: string;
    username: string;
  };
  token?: string;
}

export interface SignupResponse {
  user: {
    id: string;
    firstName: string;
    username: string;
  };
  token?: string;
}

export const authApi = {
  login: async (email: string, password: string): Promise<{ user: User; token: string }> => {
    const response = await backendClient.post<LoginResponse>(
      API_ROUTES.auth.login,
      { username: email, password },
      { includeAuth: false }
    );

    // Generate a token or use session ID
    const token = response.token || 'session-based-auth';
    
    // Save token to secure store
    await SecureStore.setItemAsync('authToken', token);

    return {
      user: {
        id: response.user.id,
        email: response.user.username,
        name: response.user.firstName,
        firstName: response.user.firstName,
      },
      token,
    };
  },

  signup: async (name: string, email: string, password: string): Promise<{ user: User; token: string }> => {
    const response = await backendClient.post<SignupResponse>(
      API_ROUTES.auth.signup,
      { firstName: name, username: email, password },
      { includeAuth: false }
    );

    // Generate a token or use session ID
    const token = response.token || 'session-based-auth';
    
    // Save token to secure store
    await SecureStore.setItemAsync('authToken', token);

    return {
      user: {
        id: response.user.id,
        email: response.user.username,
        name: response.user.firstName,
        firstName: response.user.firstName,
      },
      token,
    };
  },

  forgotPassword: async (email: string): Promise<void> => {
    await backendClient.post(
      API_ROUTES.auth.forgotPassword,
      { username: email },
      { includeAuth: false }
    );
  },

  logout: async (): Promise<void> => {
    try {
      await backendClient.get(API_ROUTES.auth.logout);
    } finally {
      // Clear token from secure store
      await SecureStore.deleteItemAsync('authToken');
    }
  },

  getProfile: async (): Promise<User> => {
    const response = await backendClient.get<{ user: any }>(API_ROUTES.auth.profile);
    
    return {
      id: response.user._id || response.user.id,
      email: response.user.username,
      name: response.user.firstName,
      firstName: response.user.firstName,
    };
  },
};
