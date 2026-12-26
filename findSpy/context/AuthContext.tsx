import AsyncStorage from "@react-native-async-storage/async-storage";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import React, { createContext, useCallback, useContext, useEffect, useState } from "react";
import { auth } from "../firebaseConfig";
import type { StringKey } from "../i18n/strings";

const GUEST_KEY = "findspy.guest";

export type AuthValidationErrors = {
  email?: StringKey;
  password?: StringKey;
};

type AuthContextType = {
  user: User | null;
  isGuest: boolean;
  loading: boolean;
  continueAsGuest: () => void;
  logOut: () => Promise<void>;
};

const AuthContext = createContext<AuthContextType | null>(null);

export function validateAuthForm(email: string, password: string): AuthValidationErrors {
  const errors: AuthValidationErrors = {};

  if (!email.trim()) {
    errors.email = "emailRequired";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
    errors.email = "emailInvalid";
  }

  if (!password) {
    errors.password = "passwordRequired";
  } else if (password.length < 6) {
    errors.password = "passwordShort";
  }

  return errors;
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [userLoaded, setUserLoaded] = useState(false);
  const [isGuest, setIsGuest] = useState(false);
  const [guestLoaded, setGuestLoaded] = useState(false);

  const saveGuest = useCallback((guest: boolean) => {
    setIsGuest(guest);
    AsyncStorage.setItem(GUEST_KEY, guest ? "yes" : "no").catch(() => {
      // Zgjedhja vlen per kete here edhe nese nuk rujtet.
    });
  }, []);

  useEffect(
    () =>
      onAuthStateChanged(auth, (firebaseUser) => {
        setUser(firebaseUser);
        setUserLoaded(true);
      }),
    [],
  );

  useEffect(() => {
    AsyncStorage.getItem(GUEST_KEY)
      .catch(() => null)
      .then((saved) => {
        setIsGuest(saved === "yes");
        setGuestLoaded(true);
      });
  }, []);

  const continueAsGuest = useCallback(() => saveGuest(true), [saveGuest]);

  const logOut = useCallback(async () => {
    await signOut(auth);
    saveGuest(false);
  }, [saveGuest]);

  return (
    <AuthContext.Provider
      value={{ user, isGuest, loading: !userLoaded || !guestLoaded, continueAsGuest, logOut }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const value = useContext(AuthContext);
  if (!value) throw new Error("useAuth must be used inside AuthProvider");
  return value;
}
