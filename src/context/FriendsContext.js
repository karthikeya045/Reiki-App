import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

const STORAGE_KEY = 'reiki.friends.v1';
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const FriendsContext = createContext(null);

export function FriendsProvider({ children }) {
  const { user } = useAuth();
  const [byAccount, setByAccount] = useState({});
  const [ready, setReady] = useState(false);
  const account = user?.email?.toLowerCase() || '';

  useEffect(() => {
    let active = true;
    AsyncStorage.getItem(STORAGE_KEY)
      .then((raw) => {
        if (!active || !raw) return;
        const saved = JSON.parse(raw);
        if (saved && typeof saved === 'object') setByAccount(saved);
      })
      .catch(() => {})
      .finally(() => {
        if (active) setReady(true);
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!ready) return;
    AsyncStorage.setItem(STORAGE_KEY, JSON.stringify(byAccount)).catch(() => {});
  }, [byAccount, ready]);

  const friends = byAccount[account] || [];

  const value = useMemo(() => ({
    friends,
    count: friends.length,
    invite(name, email) {
      const trimmedName = name.trim().replace(/\s+/g, ' ');
      const trimmedEmail = email.trim().toLowerCase();
      if (!trimmedName) return { ok: false, message: 'friends.errorName' };
      if (!EMAIL_PATTERN.test(trimmedEmail)) return { ok: false, message: 'error.email' };
      if (trimmedEmail === account) return { ok: false, message: 'friends.errorSelf' };
      if (friends.some((friend) => friend.email === trimmedEmail)) {
        return { ok: false, message: 'friends.errorDuplicate' };
      }
      const next = {
        id: `${Date.now()}`,
        name: trimmedName,
        email: trimmedEmail,
      };
      setByAccount((current) => ({
        ...current,
        [account]: [...(current[account] || []), next],
      }));
      return { ok: true, friend: next };
    },
    remove(id) {
      setByAccount((current) => ({
        ...current,
        [account]: (current[account] || []).filter((friend) => friend.id !== id),
      }));
    },
  }), [account, friends]);

  return <FriendsContext.Provider value={value}>{children}</FriendsContext.Provider>;
}

export function useFriends() {
  const context = useContext(FriendsContext);
  if (!context) {
    throw new Error('useFriends must be used within FriendsProvider');
  }
  return context;
}
