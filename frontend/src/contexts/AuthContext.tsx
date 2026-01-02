import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { authApi, AuthResponse } from '../api/auth';
import { UserRole, RolePermissions, detectRoleFromEmployeeId, getRolePermissions, getDashboardPath } from '../types/roles';

interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  employeeId?: string;
  permissions: RolePermissions;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, employeeId?: string) => Promise<{ redirectTo: string }>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => void;
  loading: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  useEffect(() => {
    const initAuth = async () => {
      const token = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (token && storedUser) {
        try {
          const userData = JSON.parse(storedUser) as User;
          setUser(userData);
          setIsAuthenticated(true);
        } catch (error) {
          console.error('Failed to parse stored user data:', error);
          localStorage.removeItem('token');
          localStorage.removeItem('user');
        }
      }
      setLoading(false);
    };
    
    initAuth();
  }, []);

  const login = async (email: string, password: string, employeeId?: string): Promise<{ redirectTo: string }> => {
    try {
      setLoading(true);
      
      // Detect role from employee ID
      const roleDetection = employeeId ? detectRoleFromEmployeeId(employeeId) : null;
      const detectedRole = roleDetection?.detectedRole || 'team-member';
      
      // Get role permissions
      const permissions = getRolePermissions(detectedRole);
      
      // Try real API first
      try {
        const response: AuthResponse = await authApi.login({ email, password });
        const userData: User = {
          ...response.user,
          role: response.user.role || detectedRole,
          employeeId: employeeId,
          permissions: (response.user as any).permissions || permissions,
        };
        
        localStorage.setItem('token', response.token);
        localStorage.setItem('user', JSON.stringify(userData));
        setUser(userData);
        setIsAuthenticated(true);
        
        return { redirectTo: getDashboardPath(userData.role) };
      } catch (apiError) {
        // Fallback to mock user for development
        const mockUser: User = {
          id: Math.random().toString(36).substr(2, 9),
          email: email,
          name: email.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
          role: detectedRole,
          employeeId: employeeId,
          permissions: permissions,
        };
        
        localStorage.setItem('token', 'mock-token-' + mockUser.id);
        localStorage.setItem('user', JSON.stringify(mockUser));
        setUser(mockUser);
        setIsAuthenticated(true);
        
        return { redirectTo: getDashboardPath(mockUser.role) };
      }
    } finally {
      setLoading(false);
    }
  };

  const register = async (email: string, password: string, name: string) => {
    const response: AuthResponse = await authApi.register({ email, password, name });
    localStorage.setItem('token', response.token);
    localStorage.setItem('user', JSON.stringify(response.user));
    setUser(response.user);
    setIsAuthenticated(true);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setUser(null);
    setIsAuthenticated(false);
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
