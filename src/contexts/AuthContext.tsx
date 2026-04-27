import { createContext, useContext, useState, type ReactNode } from 'react';
import type { User, UserRole } from '@/types/auth';

interface AuthContextValue {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (email: string, password: string, role: UserRole) => Promise<boolean>;
  loginWithGoogle: (role: UserRole) => Promise<boolean>;
  signup: (name: string, email: string, password: string, role: UserRole) => Promise<boolean>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

const STORAGE_KEY = 'himalayan-homestay:auth';
const ADMIN_CREDENTIALS = { email: 'admin@himalayanhomestays.com', password: 'admin123' };
const USERS_KEY = 'himalayan-homestay:users';

function generateId(): string {
  return `${Date.now()}-${Math.random().toString(36).substring(2, 11)}`;
}

function hashPassword(password: string): string {
  let hash = 0;
  for (let i = 0; i < password.length; i++) {
    const char = password.charCodeAt(i);
    hash = ((hash << 5) - hash) + char;
    hash = hash & hash;
  }
  return hash.toString(16);
}

function loadUsers(): Record<string, User & { passwordHash: string }> {
  try {
    const stored = localStorage.getItem(USERS_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch { return {}; }
}

function saveUsers(users: Record<string, User & { passwordHash: string }>): void {
  try { localStorage.setItem(USERS_KEY, JSON.stringify(users)); } catch {}
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      return stored ? JSON.parse(stored) : null;
    } catch { return null; }
  });
  const [isLoading, setIsLoading] = useState(false);

  const login = async (email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));

    if (role === 'admin') {
      if (email === ADMIN_CREDENTIALS.email && password === ADMIN_CREDENTIALS.password) {
        const adminUser: User = {
          id: 'admin-001', email: ADMIN_CREDENTIALS.email, name: 'Admin User', role: 'admin',
          avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80',
          createdAt: new Date().toISOString(), loginMethod: 'email',
        };
        setUser(adminUser);
        localStorage.setItem(STORAGE_KEY, JSON.stringify(adminUser));
        setIsLoading(false);
        return true;
      }
    }

    const users = loadUsers();
    const userKey = `${email}_${role}`;
    const userRecord = users[userKey];
    if (userRecord && userRecord.passwordHash === hashPassword(password)) {
      const { passwordHash, ...userData } = userRecord;
      setUser(userData);
      localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
      setIsLoading(false);
      return true;
    }

    setIsLoading(false);
    return false;
  };

  const loginWithGoogle = async (role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 1000));
    const googleUser: User = {
      id: generateId(), email: `user_${Date.now()}@gmail.com`, name: role === 'admin' ? 'Google Admin' : 'Satisfied Traveler',
      role, avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80',
      createdAt: new Date().toISOString(), loginMethod: 'google', googleId: `google_${Date.now()}`,
    };
    setUser(googleUser);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(googleUser));
    setIsLoading(false);
    return true;
  };

  const signup = async (name: string, email: string, password: string, role: UserRole): Promise<boolean> => {
    setIsLoading(true);
    await new Promise(r => setTimeout(r, 800));
    const users = loadUsers();
    const userKey = `${email}_${role}`;
    if (users[userKey]) { setIsLoading(false); return false; }

    const newUser: User & { passwordHash: string } = {
      id: generateId(), email, name, role, createdAt: new Date().toISOString(),
      loginMethod: 'email', passwordHash: hashPassword(password),
    };
    users[userKey] = newUser;
    saveUsers(users);
    const { passwordHash, ...userData } = newUser;
    setUser(userData);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(userData));
    setIsLoading(false);
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem(STORAGE_KEY);
  };

  const updateProfile = (data: Partial<User>) => {
    if (!user) return;
    const updated = { ...user, ...data };
    setUser(updated);
    localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
    const users = loadUsers();
    const userKey = `${user.email}_${user.role}`;
    if (users[userKey]) { users[userKey] = { ...users[userKey], ...data }; saveUsers(users); }
  };

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, isLoading, login, loginWithGoogle, signup, logout, updateProfile }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
}
