import React, { createContext, useContext, useState, ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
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
  register: (name: string, email: string, phone: string, password: string) => Promise<boolean>;
  logout: () => void;
  addAddress: (address: Omit<Address, 'id'>) => void;
  updateAddress: (id: string, address: Partial<Address>) => void;
  removeAddress: (id: string) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('microgreens-user');
    return savedUser ? JSON.parse(savedUser) : null;
  });

  const login = async (email: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data
    const mockUser: User = {
      id: "user-123",
      name: "John Doe",
      email: email,
      phone: "9876543210",
      addresses: [
        {
          id: "addr-1",
          street: "123 Main St",
          city: "Chennai",
          pincode: "600001",
          isDefault: true
        }
      ]
    };
    
    setUser(mockUser);
    localStorage.setItem('microgreens-user', JSON.stringify(mockUser));
    return true;
  };

  const register = async (name: string, email: string, phone: string, password: string): Promise<boolean> => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Mock user data
    const mockUser: User = {
      id: "user-" + Date.now(),
      name,
      email,
      phone,
      addresses: []
    };
    
    setUser(mockUser);
    localStorage.setItem('microgreens-user', JSON.stringify(mockUser));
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

  return (
    <AuthContext.Provider
      value={{
        user,
        login,
        register,
        logout,
        addAddress,
        updateAddress,
        removeAddress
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