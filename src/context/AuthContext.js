import React, { createContext, useContext, useMemo, useState } from 'react';

const DEMO_EMAIL = 'test@example.com';
const DEMO_PASSWORD = 'password';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [accounts, setAccounts] = useState(() => [
    { email: DEMO_EMAIL, password: DEMO_PASSWORD },
  ]);
  const [user, setUser] = useState(null);

  const value = useMemo(() => ({
    user,
    demoEmail: DEMO_EMAIL,
    demoPassword: DEMO_PASSWORD,
    signIn(email, password) {
      const account = accounts.find(
        (item) => item.email.toLowerCase() === email.trim().toLowerCase() && item.password === password,
      );
      if (!account) {
        return { ok: false, message: 'error.mismatch' };
      }
      setUser({ email: account.email });
      return { ok: true };
    },
    register(email, password) {
      const trimmed = email.trim().toLowerCase();
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return { ok: false, message: 'error.email' };
      }
      if (password.length < 6) {
        return { ok: false, message: 'error.password' };
      }
      if (accounts.some((item) => item.email.toLowerCase() === trimmed)) {
        return { ok: false, message: 'error.exists' };
      }
      setAccounts((current) => [...current, { email: trimmed, password }]);
      setUser({ email: trimmed });
      return { ok: true };
    },
    signOut() {
      setUser(null);
    },
  }), [accounts, user]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider');
  }
  return context;
}
