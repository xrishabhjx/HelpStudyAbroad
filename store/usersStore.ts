import { create } from 'zustand';

/**
 * Users State Store using Zustand
 * 
 * Implements client-side caching strategy:
 * - Caches fetched users to reduce API calls
 * - Cache key based on search query and pagination
 * - Prevents refetching already loaded data
 * - Improves performance and reduces network usage
 */

export interface User {
  id: number;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  gender: string;
  age: number;
  image: string;
  company: {
    name: string;
    department: string;
    title: string;
  };
  address: {
    address: string;
    city: string;
    state: string;
    postalCode: string;
  };
}

interface UsersState {
  users: User[];
  currentUser: User | null;
  total: number;
  isLoading: boolean;
  error: string | null;
  // Cache for storing fetched data
  cache: Record<string, { users: User[]; total: number; timestamp: number }>;
  fetchUsers: (limit: number, skip: number, search?: string) => Promise<void>;
  fetchUserById: (id: number) => Promise<void>;
  clearCache: () => void;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes cache validity

export const useUsersStore = create<UsersState>((set, get) => ({
  users: [],
  currentUser: null,
  total: 0,
  isLoading: false,
  error: null,
  cache: {},

  fetchUsers: async (limit: number, skip: number, search?: string) => {
    const cacheKey = `${search || 'all'}-${limit}-${skip}`;
    const cached = get().cache[cacheKey];
    
    // Check if we have valid cached data
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      set({
        users: cached.users,
        total: cached.total,
        isLoading: false,
      });
      return;
    }

    set({ isLoading: true, error: null });
    
    try {
      const url = search
        ? `https://dummyjson.com/users/search?q=${search}&limit=${limit}&skip=${skip}`
        : `https://dummyjson.com/users?limit=${limit}&skip=${skip}`;
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch users');
      }
      
      const data = await response.json();
      
      // Update cache
      const newCache = {
        ...get().cache,
        [cacheKey]: {
          users: data.users,
          total: data.total,
          timestamp: Date.now(),
        },
      };
      
      set({
        users: data.users,
        total: data.total,
        isLoading: false,
        cache: newCache,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch users',
        isLoading: false,
      });
    }
  },

  fetchUserById: async (id: number) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await fetch(`https://dummyjson.com/users/${id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch user');
      }
      
      const data = await response.json();
      
      set({
        currentUser: data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch user',
        isLoading: false,
      });
    }
  },

  clearCache: () => {
    set({ cache: {} });
  },
}));
