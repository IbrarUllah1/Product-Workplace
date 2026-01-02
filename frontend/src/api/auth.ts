// Mock authentication (backend not required for UI demo)
// In production, uncomment the real API calls below

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  email: string;
  password: string;
  name: string;
}

export interface AuthResponse {
  token: string;
  user: {
    id: string;
    email: string;
    name: string;
  };
}

// Mock delay to simulate network request
const mockDelay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    await mockDelay(500); // Simulate network delay
    
    // Mock successful login
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        email: credentials.email,
        name: 'Demo User'
      }
    };
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    await mockDelay(500); // Simulate network delay
    
    // Mock successful registration
    return {
      token: 'mock-jwt-token-' + Date.now(),
      user: {
        id: '1',
        email: data.email,
        name: data.name
      }
    };
  },

  getCurrentUser: async () => {
    await mockDelay(300);
    
    // Return mock user data if token exists
    const token = localStorage.getItem('token');
    if (!token) {
      throw new Error('Not authenticated');
    }
    
    return {
      id: '1',
      email: 'demo@audit.com',
      name: 'Demo User'
    };
  },
};

/* 
// Real API calls (uncomment when backend is ready)
import api from './axios';

export const authApi = {
  login: async (credentials: LoginCredentials): Promise<AuthResponse> => {
    const response = await api.post('/auth/login', credentials);
    return response.data;
  },

  register: async (data: RegisterData): Promise<AuthResponse> => {
    const response = await api.post('/auth/register', data);
    return response.data;
  },

  getCurrentUser: async () => {
    const response = await api.get('/auth/me');
    return response.data;
  },
};
*/
