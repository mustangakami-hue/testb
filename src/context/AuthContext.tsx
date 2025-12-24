import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { getApiUrl } from '../config/api';

interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: 'CLIENT' | 'HOST' | 'ADMIN' | 'AGENT';
  roles?: string[];
  avatar?: string;
  photo?: string;
  phone?: string;
  phoneNumber?: string;
  isVerified: boolean;
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isLoading: boolean;
  login: (email: string, password: string) => Promise<User>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (data: Partial<User>) => void;
  refreshUser: () => Promise<void>;
}

interface RegisterData {
  email: string;
  password: string;
  firstName: string;
  lastName: string;
  phone?: string;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(localStorage.getItem('token'));
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const checkAuth = async () => {
      const storedToken = localStorage.getItem('token');
      const storedUser = localStorage.getItem('user');
      
      if (storedUser) {
        try {
          const userData = JSON.parse(storedUser);
          setUser(userData);
        } catch {
          // Invalid JSON, clear it
          localStorage.removeItem('user');
        }
      }
      
      if (storedToken) {
        try {
          const res = await fetch(getApiUrl('/auth/me'), {
            headers: { Authorization: `Bearer ${storedToken}` }
          });
          if (res.ok) {
            const response = await res.json();
            const userData = response.data || response.user || response;
            const roles = userData.roles || [];
            const primaryRole = roles.includes('ADMIN') ? 'ADMIN' : 
                               roles.includes('AGENT') ? 'AGENT' :
                               roles.includes('HOST') ? 'HOST' : 'CLIENT';
            
            const updatedUser = {
              id: userData.id,
              email: userData.email,
              firstName: userData.firstName,
              lastName: userData.lastName,
              role: primaryRole,
              roles: roles,
              avatar: userData.photo,
              photo: userData.photo,
              phone: userData.phoneNumber,
              isVerified: userData.isVerified || false
            };
            setUser(updatedUser);
            // Update localStorage with latest data
            localStorage.setItem('user', JSON.stringify(updatedUser));
            setToken(storedToken);
          } else {
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            setToken(null);
          }
        } catch {
          localStorage.removeItem('token');
          localStorage.removeItem('user');
          setToken(null);
        }
      }
      setIsLoading(false);
    };
    checkAuth();
  }, []);

  const login = async (email: string, password: string): Promise<User> => {
    const res = await fetch(getApiUrl('/auth/signin'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, password })
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Login failed');
    }
    
    const response = await res.json();
    const data = response.data || response;
    const roles = data.roles || [];
    const primaryRole = roles.includes('ADMIN') ? 'ADMIN' : 
                       roles.includes('AGENT') ? 'AGENT' :
                       roles.includes('HOST') ? 'HOST' : 'CLIENT';
    
    const userData: User = {
      id: data.id,
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: primaryRole as 'CLIENT' | 'HOST' | 'ADMIN' | 'AGENT',
      roles: roles,
      avatar: data.photo,
      photo: data.photo,
      isVerified: true
    };
    
    setUser(userData);
    setToken(data.token);
    localStorage.setItem('token', data.token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    return userData;
  };

  const register = async (registerData: RegisterData) => {
    const res = await fetch(getApiUrl('/auth/signup'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        email: registerData.email,
        password: registerData.password,
        firstName: registerData.firstName,
        lastName: registerData.lastName,
        phoneNumber: registerData.phone || '0781234567'
      })
    });
    
    if (!res.ok) {
      const error = await res.json();
      throw new Error(error.message || 'Registration failed');
    }
    
    const response = await res.json();
    const data = response.data || response;
    const roles = data.roles || ['CLIENT'];
    const primaryRole = roles.includes('ADMIN') ? 'ADMIN' : 
                       roles.includes('AGENT') ? 'AGENT' :
                       roles.includes('HOST') ? 'HOST' : 'CLIENT';
    
    setUser({
      id: data.id || '',
      email: data.email,
      firstName: data.firstName,
      lastName: data.lastName,
      role: primaryRole,
      roles: roles,
      avatar: data.photo,
      isVerified: false
    });
    setToken(data.token);
    localStorage.setItem('token', data.token);
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem('token');
    localStorage.removeItem('user');
  };

  const updateUser = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { 
        ...user, 
        ...data,
        // Ensure photo/avatar stay in sync
        avatar: data.photo || data.avatar || user.avatar,
        photo: data.photo || data.avatar || user.photo,
      };
      setUser(updatedUser);
      // Store updated user in localStorage for persistence
      localStorage.setItem('user', JSON.stringify(updatedUser));
    }
  };

  const refreshUser = async () => {
    if (!token || !user?.id) return;
    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE_URL || 'https://iru-voyage-be-production.up.railway.app/api'}/users/${user.id}`, {
        method: 'GET',
        headers: { 
          'Authorization': `Bearer ${token}`,
          'Content-Type': 'application/json'
        },
      });
      
      if (response.ok) {
        const data = await response.json();
        const userData = data.data || data;
        console.log('📸 User refreshed from API:', userData);
        updateUser(userData);
      }
    } catch (err) {
      console.error('Failed to refresh user:', err);
    }
  };

  return (
    <AuthContext.Provider value={{ user, token, isLoading, login, register, logout, updateUser, refreshUser }}>
      {children}
    </AuthContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
