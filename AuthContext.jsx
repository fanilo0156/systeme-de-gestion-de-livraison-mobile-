import { createContext, useCallback, useEffect, useMemo, useState } from "react";

import { loginApi } from "../api/auth.api";
import {
  clearAuthStorage,
  getToken,
  getUser,
  saveAuthSession,
} from "../utils/storage";

export const AuthContext = createContext(null);

function extraireToken(data) {
  return (
    data?.token ||
    data?.accessToken ||
    data?.jwt ||
    data?.data?.token ||
    data?.data?.accessToken ||
    data?.result?.token ||
    null
  );
}

function extraireUser(data) {
  return (
    data?.user ||
    data?.utilisateur ||
    data?.livreur ||
    data?.admin ||
    data?.data?.user ||
    data?.data?.utilisateur ||
    data?.result?.user ||
    null
  );
}

function obtenirRole(user) {
  return String(user?.role || "").toLowerCase();
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);

  const [loadingSession, setLoadingSession] = useState(true);
  const [loginLoading, setLoginLoading] = useState(false);
  const [authError, setAuthError] = useState("");

  const chargerSession = useCallback(async () => {
    try {
      setLoadingSession(true);
      setAuthError("");

      const savedToken = await getToken();
      const savedUser = await getUser();

      if (savedToken && savedUser) {
        setToken(savedToken);
        setUser(savedUser);
      } else {
        setToken(null);
        setUser(null);
      }
    } catch (error) {
      setToken(null);
      setUser(null);
      setAuthError("Impossible de charger la session.");
    } finally {
      setLoadingSession(false);
    }
  }, []);

  useEffect(() => {
    chargerSession();
  }, [chargerSession]);

  const login = useCallback(async ({ email, password, motDePasse }) => {
    try {
      setLoginLoading(true);
      setAuthError("");

      const data = await loginApi({
        email,
        password,
        motDePasse: motDePasse || password,
      });

      const receivedToken = extraireToken(data);
      const receivedUser = extraireUser(data);

      if (!receivedToken) {
        throw new Error("Token non reçu depuis le backend.");
      }

      if (!receivedUser) {
        throw new Error("Utilisateur non reçu depuis le backend.");
      }

      await saveAuthSession({
        token: receivedToken,
        user: receivedUser,
      });

      setToken(receivedToken);
      setUser(receivedUser);

      return {
        success: true,
        token: receivedToken,
        user: receivedUser,
      };
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data?.error ||
        error.message ||
        "Connexion impossible.";

      setAuthError(message);

      return {
        success: false,
        message,
      };
    } finally {
      setLoginLoading(false);
    }
  }, []);

  const logout = useCallback(async () => {
    await clearAuthStorage();

    setToken(null);
    setUser(null);
    setAuthError("");

    return {
      success: true,
    };
  }, []);

  const value = useMemo(() => {
    const role = obtenirRole(user);

    return {
      user,
      token,

      role,
      isAuthenticated: Boolean(token && user),
      isAdmin: role === "admin",
      isLivreur: role === "livreur" || role === "driver",

      loadingSession,
      loginLoading,
      authError,

      login,
      logout,
      chargerSession,
      setAuthError,
    };
  }, [
    user,
    token,
    loadingSession,
    loginLoading,
    authError,
    login,
    logout,
    chargerSession,
  ]);

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}