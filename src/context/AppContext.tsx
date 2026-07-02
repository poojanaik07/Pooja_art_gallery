import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { PageType, Artwork, CartItem, Order, User, ShippingAddress } from '../types';
import { supabase, isSupabaseConfigured } from '../lib/supabase';
import {
  fetchProfile,
  fetchOrders,
  updateProfile,
  createOrder,
  signInWithEmail,
  signUpWithEmail,
  signInWithGoogle,
  resetPassword,
  signOut,
  ensureProfile
} from '../services/supabaseService';

interface AppContextType {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  currentPage: PageType;
  selectedArtworkId: string | null;
  navigate: (page: PageType, artworkId?: string | null) => void;
  cart: CartItem[];
  addToCart: (artwork: Artwork) => boolean;
  removeFromCart: (artworkId: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartShipping: number;
  cartTotal: number;
  user: User | null;
  authLoading: boolean;
  login: (email: string, password: string) => Promise<{ error?: string }>;
  signup: (fullName: string, email: string, password: string) => Promise<{ error?: string }>;
  loginWithGoogle: () => Promise<{ error?: string }>;
  forgotPassword: (email: string) => Promise<{ error?: string }>;
  logout: () => Promise<void>;
  updateShippingAddress: (address: ShippingAddress) => Promise<void>;
  orders: Order[];
  placeOrder: (shippingInfo: ShippingAddress, paymentMethod: string) => Promise<void>;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  showAuthWarning: boolean;
  setShowAuthWarning: (show: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    const saved = localStorage.getItem('gallery-theme');
    return (saved as 'light' | 'dark') || 'dark';
  });

  const [currentPage, setCurrentPage] = useState<PageType>('home');
  const [selectedArtworkId, setSelectedArtworkId] = useState<string | null>(null);

  const [cart, setCart] = useState<CartItem[]>(() => {
    const saved = localStorage.getItem('gallery-cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [user, setUser] = useState<User | null>(null);
  const [authUserId, setAuthUserId] = useState<string | null>(null);
  const [authLoading, setAuthLoading] = useState(true);
  const [orders, setOrders] = useState<Order[]>([]);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAuthWarning, setShowAuthWarning] = useState(false);

  const loadUserData = useCallback(async (userId: string) => {
    const [profile, userOrders] = await Promise.all([
      fetchProfile(userId),
      fetchOrders(userId)
    ]);
    if (profile) setUser(profile);
    setOrders(userOrders);
  }, []);

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    localStorage.setItem('gallery-theme', theme);
  }, [theme]);

  useEffect(() => {
    localStorage.setItem('gallery-cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      setAuthLoading(false);
      return;
    }

    supabase.auth.getSession().then(({ data: { session } }) => {
      if (session?.user) {
        setAuthUserId(session.user.id);
        loadUserData(session.user.id).finally(() => setAuthLoading(false));
      } else {
        setAuthLoading(false);
      }
    });

    const { data: { subscription } } = supabase.auth.onAuthStateChange(async (_event, session) => {
      if (session?.user) {
        setAuthUserId(session.user.id);
        await loadUserData(session.user.id);
      } else {
        setAuthUserId(null);
        setUser(null);
        setOrders([]);
      }
    });

    return () => subscription.unsubscribe();
  }, [loadUserData]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  const navigate = (page: PageType, artworkId: string | null = null) => {
    setCurrentPage(page);
    if (artworkId) {
      setSelectedArtworkId(artworkId);
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addToCart = (artwork: Artwork): boolean => {
    if (!user) {
      setShowAuthWarning(true);
      return false;
    }

    const exists = cart.some((item) => item.artwork.id === artwork.id);
    if (exists) return true;

    setCart((prev) => [...prev, { artwork, quantity: 1 }]);
    return true;
  };

  const removeFromCart = (artworkId: string) => {
    setCart((prev) => prev.filter((item) => item.artwork.id !== artworkId));
  };

  const clearCart = () => {
    setCart([]);
  };

  const cartSubtotal = cart.reduce((total, item) => total + item.artwork.price * item.quantity, 0);
  const cartShipping = cart.length > 0 ? 250 : 0;
  const cartTotal = cartSubtotal + cartShipping;

  const login = async (email: string, password: string) => {
    if (!isSupabaseConfigured) return { error: 'Authentication is not configured.' };
    const { data, error } = await signInWithEmail(email, password);
    if (error) {
      const msg = error.message.toLowerCase().includes('invalid')
        ? 'Invalid email or password. Please try again.'
        : error.message;
      return { error: msg };
    }
    if (data.user) {
      await loadUserData(data.user.id);
    }
    return {};
  };

  const signup = async (fullName: string, email: string, password: string) => {
    if (!isSupabaseConfigured) return { error: 'Authentication is not configured.' };
    const { data, error } = await signUpWithEmail(fullName, email, password);
    if (error) return { error: error.message };

    let userId = data.user?.id;
    let session = data.session;

    // Auto-login after signup (no email verification step)
    if (!session) {
      const { data: loginData, error: loginError } = await signInWithEmail(email, password);
      if (loginError) {
        return { error: loginError.message };
      }
      userId = loginData.user?.id;
      session = loginData.session;
    }

    if (userId) {
      await ensureProfile(userId, fullName, email);
      await loadUserData(userId);
    }

    return {};
  };

  const loginWithGoogle = async () => {
    const { error } = await signInWithGoogle();
    if (error) return { error: error.message };
    return {};
  };

  const forgotPassword = async (email: string) => {
    const { error } = await resetPassword(email);
    if (error) return { error: error.message };
    return {};
  };

  const logout = async () => {
    await signOut();
    setUser(null);
    setAuthUserId(null);
    setOrders([]);
    setCart([]);
    navigate('home');
  };

  const updateShippingAddress = async (address: ShippingAddress) => {
    if (!authUserId) return;
    await updateProfile(authUserId, address);
    setUser((prev) => (prev ? { ...prev, shippingAddress: address, fullName: address.fullName, email: address.email } : null));
  };

  const placeOrder = async (shippingInfo: ShippingAddress, paymentMethod: string) => {
    if (cart.length === 0 || !authUserId) return;

    const newOrder: Order = {
      id: `ORD-${new Date().getFullYear()}-${Math.floor(1000 + Math.random() * 9000)}`,
      items: [...cart],
      subtotal: cartSubtotal,
      shipping: cartShipping,
      total: cartTotal,
      date: new Date().toISOString().split('T')[0],
      status: 'Processing',
      shippingAddress: shippingInfo
    };

    await createOrder(authUserId, newOrder, paymentMethod);
    setOrders((prev) => [newOrder, ...prev]);
    await updateShippingAddress(shippingInfo);
    clearCart();
    navigate('order-success');
  };

  return (
    <AppContext.Provider
      value={{
        theme,
        toggleTheme,
        currentPage,
        selectedArtworkId,
        navigate,
        cart,
        addToCart,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartShipping,
        cartTotal,
        user,
        authLoading,
        login,
        signup,
        loginWithGoogle,
        forgotPassword,
        logout,
        updateShippingAddress,
        orders,
        placeOrder,
        searchQuery,
        setSearchQuery,
        showAuthWarning,
        setShowAuthWarning
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
};
