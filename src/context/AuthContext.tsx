import React, { createContext, useContext, useState, useEffect } from 'react';
import { User, Role } from '../types';
import { INITIAL_USERS } from '../data/mockData';

interface AuthContextType {
  currentUser: User;
  users: User[];
  switchUserRole: (userId: string) => void;
  loginAsCustomer: (customerId: string) => void;
  updateUser: (updatedUser: User) => void;
  resetUsers: () => void;
  isSuperAdmin: boolean;
  isStaff: boolean;
  isCustomer: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [users, setUsers] = useState<User[]>(() => {
    const version = localStorage.getItem('kmz_demo_version_v4');
    const saved = localStorage.getItem('kmz_crm_users');
    if (!version || !saved) {
      localStorage.setItem('kmz_demo_version_v4', 'true');
      localStorage.setItem('kmz_crm_users', JSON.stringify(INITIAL_USERS));
      return INITIAL_USERS;
    }
    return JSON.parse(saved);
  });

  const [currentUserId, setCurrentUserId] = useState<string>(() => {
    const savedId = localStorage.getItem('kmz_crm_current_user_id');
    return savedId || 'u-1'; // Default to Super Admin
  });

  useEffect(() => {
    localStorage.setItem('kmz_crm_users', JSON.stringify(users));
  }, [users]);

  useEffect(() => {
    localStorage.setItem('kmz_crm_current_user_id', currentUserId);
  }, [currentUserId]);

  const resetUsers = () => {
    setUsers(INITIAL_USERS);
    setCurrentUserId('u-1');
    localStorage.setItem('kmz_crm_users', JSON.stringify(INITIAL_USERS));
    localStorage.setItem('kmz_crm_current_user_id', 'u-1');
    localStorage.setItem('kmz_demo_version_v4', 'true');
  };

  const currentUser = users.find((u) => u.id === currentUserId) || users[0];

  const switchUserRole = (userId: string) => {
    setCurrentUserId(userId);
  };

  const loginAsCustomer = (customerId: string) => {
    // Find or create a user mapped to this customer
    const existing = users.find((u) => u.customerId === customerId);
    if (existing) {
      setCurrentUserId(existing.id);
    } else {
      const newUser: User = {
        id: `u-cust-${Date.now()}`,
        name: `Customer ${customerId}`,
        email: `customer_${customerId}@kmz.com`,
        role: 'customer',
        customerId,
      };
      setUsers((prev) => [...prev, newUser]);
      setCurrentUserId(newUser.id);
    }
  };

  const updateUser = (updatedUser: User) => {
    setUsers((prev) => prev.map((u) => (u.id === updatedUser.id ? updatedUser : u)));
  };

  const isSuperAdmin = currentUser.role === 'super_admin';
  const isStaff = currentUser.role === 'staff' || currentUser.role === 'super_admin';
  const isCustomer = currentUser.role === 'customer';

  return (
    <AuthContext.Provider
      value={{
        currentUser,
        users,
        switchUserRole,
        loginAsCustomer,
        updateUser,
        resetUsers,
        isSuperAdmin,
        isStaff,
        isCustomer,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
