import { create } from 'zustand';
import { UserProfile, UserRole, LanguageCode } from '../types';

interface AuthState {
  user: UserProfile | null;
  role: UserRole;
  isAuthenticated: boolean;
  setRole: (role: UserRole) => void;
  setUser: (user: UserProfile | null) => void;
  setLanguage: (lang: LanguageCode) => void;
  loginWithGoogle: (role?: UserRole, googleEmail?: string) => Promise<UserProfile>;
  loginWithCredentials: (email: string, role: UserRole, name?: string) => Promise<UserProfile>;
  updateProfile: (updates: Partial<UserProfile>) => void;
  logout: () => void;
}

const STORAGE_KEY = 'herbchain_auth_user';

const getInitialUser = (): UserProfile => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      return JSON.parse(saved);
    }
  } catch (e) {
    console.error('Failed to parse auth user from localStorage:', e);
  }
  return {
    uid: 'USR-8821',
    name: 'Jithesh Suvarna',
    email: 'jitheshsuvarna9731829845@gmail.com',
    role: 'SELLER',
    preferredLanguage: 'en',
    organization: 'GreenRoot Ayurvedic Producers',
    location: 'Shivamogga, Karnataka, India',
    isVerified: true,
    rewardsPoints: 1250,
  };
};

const initialUser = getInitialUser();

export const useAuthStore = create<AuthState>((set, get) => ({
  user: initialUser,
  role: initialUser.role,
  isAuthenticated: Boolean(initialUser),

  setRole: (role) =>
    set((state) => {
      const updatedUser = state.user ? { ...state.user, role } : null;
      if (updatedUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      }
      return { role, user: updatedUser };
    }),

  setUser: (user) => {
    if (user) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(user));
    } else {
      localStorage.removeItem(STORAGE_KEY);
    }
    set({ user, role: user ? user.role : 'RECEIVER', isAuthenticated: Boolean(user) });
  },

  setLanguage: (lang) =>
    set((state) => {
      const updatedUser = state.user ? { ...state.user, preferredLanguage: lang } : null;
      if (updatedUser) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      }
      return { user: updatedUser };
    }),

  loginWithGoogle: async (selectedRole = 'SELLER', googleEmail = 'jitheshsuvarna9731829845@gmail.com') => {
    // Simulated Google OAuth Flow or Google Auth
    const newUser: UserProfile = {
      uid: 'GOOG-' + Math.floor(100000 + Math.random() * 900000),
      name: googleEmail.split('@')[0].replace(/[._]/g, ' ').replace(/\b\w/g, l => l.toUpperCase()),
      email: googleEmail,
      role: selectedRole,
      preferredLanguage: 'en',
      organization: selectedRole === 'SELLER' ? 'Apex Botanicals Co.' : selectedRole === 'RECEIVER' ? 'AyurPharm Quality Labs' : 'ISO Compliance Authority',
      location: 'Bengaluru, India',
      isVerified: true,
      rewardsPoints: 500,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    set({ user: newUser, role: selectedRole, isAuthenticated: true });
    return newUser;
  },

  loginWithCredentials: async (email, selectedRole, name) => {
    const newUser: UserProfile = {
      uid: 'USR-' + Math.floor(1000 + Math.random() * 9000),
      name: name || email.split('@')[0],
      email: email,
      role: selectedRole,
      preferredLanguage: 'en',
      organization: selectedRole === 'SELLER' ? 'Organic Herbal Estate' : 'HealthCare Partner Labs',
      location: 'Karnataka, India',
      isVerified: true,
      rewardsPoints: 200,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newUser));
    set({ user: newUser, role: selectedRole, isAuthenticated: true });
    return newUser;
  },

  updateProfile: (updates) => {
    set((state) => {
      if (!state.user) return state;
      const updatedUser = { ...state.user, ...updates };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedUser));
      return { user: updatedUser, role: updatedUser.role };
    });
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ user: null, role: 'RECEIVER', isAuthenticated: false });
  },
}));

