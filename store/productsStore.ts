import { create } from 'zustand';

/**
 * Products State Store using Zustand
 * 
 * Caching Strategy:
 * - Stores fetched products data with cache keys
 * - Cache includes search queries, categories, and pagination
 * - 5-minute cache validity to balance freshness and performance
 * - Reduces unnecessary API calls for repeated queries
 * - Improves user experience with instant data display
 */

export interface Product {
  id: number;
  title: string;
  description: string;
  price: number;
  discountPercentage: number;
  rating: number;
  stock: number;
  brand: string;
  category: string;
  thumbnail: string;
  images: string[];
}

interface ProductsState {
  products: Product[];
  currentProduct: Product | null;
  categories: string[];
  total: number;
  isLoading: boolean;
  error: string | null;
  cache: Record<string, { products: Product[]; total: number; timestamp: number }>;
  fetchProducts: (limit: number, skip: number, search?: string, category?: string) => Promise<void>;
  fetchProductById: (id: number) => Promise<void>;
  fetchCategories: () => Promise<void>;
  clearCache: () => void;
}

const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

export const useProductsStore = create<ProductsState>((set, get) => ({
  products: [],
  currentProduct: null,
  categories: [],
  total: 0,
  isLoading: false,
  error: null,
  cache: {},

  fetchProducts: async (limit: number, skip: number, search?: string, category?: string) => {
    const cacheKey = `${category || 'all'}-${search || 'none'}-${limit}-${skip}`;
    const cached = get().cache[cacheKey];
    
    // Return cached data if valid
    if (cached && Date.now() - cached.timestamp < CACHE_DURATION) {
      set({
        products: cached.products,
        total: cached.total,
        isLoading: false,
      });
      return;
    }

    set({ isLoading: true, error: null });
    
    try {
      let url: string;
      
      if (search) {
        url = `https://dummyjson.com/products/search?q=${search}&limit=${limit}&skip=${skip}`;
      } else if (category && category !== 'all') {
        url = `https://dummyjson.com/products/category/${category}?limit=${limit}&skip=${skip}`;
      } else {
        url = `https://dummyjson.com/products?limit=${limit}&skip=${skip}`;
      }
      
      const response = await fetch(url);
      
      if (!response.ok) {
        throw new Error('Failed to fetch products');
      }
      
      const data = await response.json();
      
      // Update cache
      const newCache = {
        ...get().cache,
        [cacheKey]: {
          products: data.products,
          total: data.total,
          timestamp: Date.now(),
        },
      };
      
      set({
        products: data.products,
        total: data.total,
        isLoading: false,
        cache: newCache,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch products',
        isLoading: false,
      });
    }
  },

  fetchProductById: async (id: number) => {
    set({ isLoading: true, error: null });
    
    try {
      const response = await fetch(`https://dummyjson.com/products/${id}`);
      
      if (!response.ok) {
        throw new Error('Failed to fetch product');
      }
      
      const data = await response.json();
      
      set({
        currentProduct: data,
        isLoading: false,
      });
    } catch (error) {
      set({
        error: error instanceof Error ? error.message : 'Failed to fetch product',
        isLoading: false,
      });
    }
  },

  fetchCategories: async () => {
    try {
      const response = await fetch('https://dummyjson.com/products/categories');
      
      if (!response.ok) {
        throw new Error('Failed to fetch categories');
      }
      
      const data = await response.json();
      set({ categories: data });
    } catch (error) {
      console.error('Failed to fetch categories:', error);
    }
  },

  clearCache: () => {
    set({ cache: {} });
  },
}));
