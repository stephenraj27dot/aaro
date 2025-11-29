import React, { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  profilePic?: string;
  addresses: Address[];
}

interface Address {
  id: string;
  street: string;
  city: string;
  pincode: string;
  isDefault: boolean;
}

interface AuthContextType {
  user: User | null;
  login: (email: string, password: string) => Promise<boolean>;
  register: (name: string, email: string, phone: string, password: string, profilePic?: string) => Promise<boolean>;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  removeAddress: (id: string) => void;
  updateProfile: (profile: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('microgreens-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Helpers for user storage and password hashing
  const loadUsers = (): Array<User & { passwordHash: string }> => {
    const raw = localStorage.getItem('microgreens-users');
    return raw ? JSON.parse(raw) : [];
  };

  const saveUsers = (users: Array<User & { passwordHash: string }>) => {
    localStorage.setItem('microgreens-users', JSON.stringify(users));
  };

  const hashPassword = async (password: string): Promise<string> => {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const hashBuffer = await crypto.subtle.digest('SHA-256', data);
    const hashArray = Array.from(new Uint8Array(hashBuffer));
    return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
  };

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate small network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = loadUsers();
    const inputHash = await hashPassword(password);
    const found = users.find(u => u.email.toLowerCase() === email.toLowerCase() && u.passwordHash === inputHash);

    if (!found) {
      return false;
    }

    const { passwordHash, ...safeUser } = found;
    setUser(safeUser);
    localStorage.setItem('microgreens-user', JSON.stringify(safeUser));
    return true;
  };

  const register = async (name: string, email: string, phone: string, password: string, profilePic?: string): Promise<boolean> => {
    // Simulate small network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    const users = loadUsers();
    const exists = users.some(u => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return false; // email already registered
    }

    const passwordHash = await hashPassword(password);
    const newUser: User & { passwordHash: string } = {
      id: "user-" + Date.now(),
      name,
      email,
      phone,
      profilePic,
      addresses: [],
      passwordHash
    };

    const updated = [...users, newUser];
    saveUsers(updated);

    const { passwordHash: _, ...safeUser } = newUser;
    setUser(safeUser);
    localStorage.setItem('microgreens-user', JSON.stringify(safeUser));
    return true;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('microgreens-user');
  };

  const addAddress = (address: Omit<Address, 'id'>) => {
    if (!user) return;
    
    const newAddress: Address = {
      ...address,
      id: "addr-" + Date.now()
    };
    
    const updatedUser = {
      ...user,
      addresses: [...user.addresses, newAddress]
    };
    
    setUser(updatedUser);
    localStorage.setItem('microgreens-user', JSON.stringify(updatedUser));
  };

  const updateAddress = (id: string, address: Partial<Address>) => {
    if (!user) return;
    
    const updatedAddresses = user.addresses.map(addr => 
      addr.id === id ? { ...addr, ...address } : addr
    );
    
    const updatedUser = {
      ...user,
      addresses: updatedAddresses
    };
    
    setUser(updatedUser);
    localStorage.setItem('microgreens-user', JSON.stringify(updatedUser));
  };

  const removeAddress = (id: string) => {
    if (!user) return;
    
    const updatedAddresses = user.addresses.filter(addr => addr.id !== id);
    
    const updatedUser = {
      ...user,
      addresses: updatedAddresses
    };
    
    setUser(updatedUser);
    localStorage.setItem('microgreens-user', JSON.stringify(updatedUser));
  };

  const updateProfile = (profile: Partial<User>) => {
    if (!user) return;
    const updatedUser = { ...user, ...profile };
    setUser(updatedUser);
    localStorage.setItem('microgreens-user', JSON.stringify(updatedUser));

    // also reflect in users list if email matches
    const users = loadUsers();
    const idx = users.findIndex(u => u.email.toLowerCase() === user.email.toLowerCase());
    if (idx >= 0) {
      const merged = { ...users[idx], ...profile } as User & { passwordHash: string };
      users[idx] = merged;
      saveUsers(users);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        addAddress,
        updateAddress,
        removeAddress,
        updateProfile
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
