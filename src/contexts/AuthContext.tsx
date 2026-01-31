import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { FarmerStock } from '@/types';

interface User {
  id: string;
  email: string;
  fullName: string;
  phone?: string;
  village?: string;
  district?: string;
  createdAt: string;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  register: (email: string, password: string, fullName: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => void;
  updateProfile: (data: Partial<User>) => void;
  userListings: FarmerStock[];
  addListing: (listing: Omit<FarmerStock, 'id' | 'listedAt'>) => void;
  deleteListing: (id: string) => void;
  updateListing: (id: string, data: Partial<FarmerStock>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Generate unique ID
const generateId = () => Math.random().toString(36).substring(2, 15);

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const saved = localStorage.getItem('kisanmandi-user');
    return saved ? JSON.parse(saved) : null;
  });

  const [userListings, setUserListings] = useState<FarmerStock[]>(() => {
    const saved = localStorage.getItem('kisanmandi-user-listings');
    return saved ? JSON.parse(saved) : [];
  });

  // Save user to localStorage when it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('kisanmandi-user', JSON.stringify(user));
    } else {
      localStorage.removeItem('kisanmandi-user');
    }
  }, [user]);

  // Save listings to localStorage
  useEffect(() => {
    localStorage.setItem('kisanmandi-user-listings', JSON.stringify(userListings));
  }, [userListings]);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    // Get stored users
    const storedUsers = JSON.parse(localStorage.getItem('kisanmandi-users') || '[]');
    const foundUser = storedUsers.find((u: any) => u.email === email && u.password === password);
    
    if (foundUser) {
      const { password: _, ...userWithoutPassword } = foundUser;
      setUser(userWithoutPassword);
      
      // Load user's listings
      const allListings = JSON.parse(localStorage.getItem('kisanmandi-all-listings') || '[]');
      const myListings = allListings.filter((l: FarmerStock & { userId: string }) => l.userId === foundUser.id);
      setUserListings(myListings);
      
      return { success: true };
    }
    
    return { success: false, error: 'Invalid email or password' };
  };

  const register = async (email: string, password: string, fullName: string): Promise<{ success: boolean; error?: string }> => {
    // Get stored users
    const storedUsers = JSON.parse(localStorage.getItem('kisanmandi-users') || '[]');
    
    // Check if email already exists
    if (storedUsers.some((u: any) => u.email === email)) {
      return { success: false, error: 'Email already registered' };
    }
    
    // Create new user
    const newUser: User & { password: string } = {
      id: generateId(),
      email,
      password,
      fullName,
      createdAt: new Date().toISOString(),
    };
    
    // Save to users list
    storedUsers.push(newUser);
    localStorage.setItem('kisanmandi-users', JSON.stringify(storedUsers));
    
    // Set current user (without password)
    const { password: _, ...userWithoutPassword } = newUser;
    setUser(userWithoutPassword);
    setUserListings([]);
    
    return { success: true };
  };

  const logout = () => {
    setUser(null);
    setUserListings([]);
    localStorage.removeItem('kisanmandi-user');
    localStorage.removeItem('kisanmandi-user-listings');
  };

  const updateProfile = (data: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...data };
      setUser(updatedUser);
      
      // Update in users list too
      const storedUsers = JSON.parse(localStorage.getItem('kisanmandi-users') || '[]');
      const index = storedUsers.findIndex((u: any) => u.id === user.id);
      if (index !== -1) {
        storedUsers[index] = { ...storedUsers[index], ...data };
        localStorage.setItem('kisanmandi-users', JSON.stringify(storedUsers));
      }
    }
  };

  const addListing = (listing: Omit<FarmerStock, 'id' | 'listedAt'>) => {
    if (!user) return;
    
    const newListing: FarmerStock & { userId: string } = {
      ...listing,
      id: generateId(),
      listedAt: new Date().toISOString(),
      userId: user.id,
    };
    
    // Add to user's listings
    setUserListings(prev => [newListing, ...prev]);
    
    // Add to all listings
    const allListings = JSON.parse(localStorage.getItem('kisanmandi-all-listings') || '[]');
    allListings.push(newListing);
    localStorage.setItem('kisanmandi-all-listings', JSON.stringify(allListings));
  };

  const deleteListing = (id: string) => {
    setUserListings(prev => prev.filter(l => l.id !== id));
    
    // Remove from all listings
    const allListings = JSON.parse(localStorage.getItem('kisanmandi-all-listings') || '[]');
    const updated = allListings.filter((l: any) => l.id !== id);
    localStorage.setItem('kisanmandi-all-listings', JSON.stringify(updated));
  };

  const updateListing = (id: string, data: Partial<FarmerStock>) => {
    setUserListings(prev => prev.map(l => l.id === id ? { ...l, ...data } : l));
    
    // Update in all listings
    const allListings = JSON.parse(localStorage.getItem('kisanmandi-all-listings') || '[]');
    const updated = allListings.map((l: any) => l.id === id ? { ...l, ...data } : l);
    localStorage.setItem('kisanmandi-all-listings', JSON.stringify(updated));
  };

  return (
    <AuthContext.Provider value={{
      user,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      updateProfile,
      userListings,
      addListing,
      deleteListing,
      updateListing,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
