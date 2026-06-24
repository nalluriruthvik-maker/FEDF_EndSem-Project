// GlobeTrek AI Authentication Context
import React, { createContext, useContext, useState, useEffect } from 'react';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Fetch currently logged-in user and list of registered users from Local Storage
    const savedUser = localStorage.getItem('globetrek_user');
    const savedUsers = localStorage.getItem('globetrek_registered_users');

    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
    if (savedUsers) {
      setUsers(JSON.parse(savedUsers));
    }
    setLoading(false);
  }, []);

  // Login handler
  const login = (email, password) => {
    const matchedUser = users.find(
      (u) => u.email.toLowerCase() === email.toLowerCase() && u.password === password
    );

    if (matchedUser) {
      const sessionUser = {
        name: matchedUser.name,
        email: matchedUser.email,
        avatar: matchedUser.avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(matchedUser.name)}`
      };
      setUser(sessionUser);
      localStorage.setItem('globetrek_user', JSON.stringify(sessionUser));
      return { success: true };
    }
    return { success: false, message: "Invalid email or password." };
  };

  // Register handler
  const register = (name, email, password) => {
    const exists = users.some((u) => u.email.toLowerCase() === email.toLowerCase());
    if (exists) {
      return { success: false, message: "An account with this email already exists." };
    }

    const newUser = {
      name,
      email,
      password,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);
    localStorage.setItem('globetrek_registered_users', JSON.stringify(updatedUsers));

    // Auto-login after successful sign up
    const sessionUser = {
      name: newUser.name,
      email: newUser.email,
      avatar: newUser.avatar
    };
    setUser(sessionUser);
    localStorage.setItem('globetrek_user', JSON.stringify(sessionUser));

    return { success: true };
  };

  // Logout handler
  const logout = () => {
    setUser(null);
    localStorage.removeItem('globetrek_user');
    return { success: true };
  };

  // Update profile handler
  const updateProfile = (name, avatar = null) => {
    if (!user) return { success: false, message: "No active session." };

    const updatedUser = {
      ...user,
      name,
      avatar: avatar || `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`
    };

    setUser(updatedUser);
    localStorage.setItem('globetrek_user', JSON.stringify(updatedUser));

    // Update registered users array as well
    const updatedUsers = users.map((u) => {
      if (u.email.toLowerCase() === user.email.toLowerCase()) {
        return { ...u, name, avatar: updatedUser.avatar };
      }
      return u;
    });

    setUsers(updatedUsers);
    localStorage.setItem('globetrek_registered_users', JSON.stringify(updatedUsers));

    return { success: true };
  };

  return (
    <AuthContext.Provider value={{ user, users, login, register, logout, updateProfile, loading }}>
      {!loading && children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
