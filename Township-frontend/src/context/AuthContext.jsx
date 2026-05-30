import { createContext, useCallback, useContext, useEffect, useState } from "react";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

const AuthContext = createContext(null);
const TOKEN_KEY = "token";
const USER_KEY = "authUser";

const normalizeRole = (role) =>
  typeof role === "string" ? role.toLowerCase() : "user";

const normalizeUser = (user) => {
  if (!user) {
    return null;
  }

  return {
    ...user,
    role: normalizeRole(user.role),
  };
};

const getStoredUser = () => {
  try {
    const storedUser = localStorage.getItem(USER_KEY);

    if (storedUser) {
      return normalizeUser(JSON.parse(storedUser));
    }

    const token = localStorage.getItem(TOKEN_KEY);
    return token ? normalizeUser(jwtDecode(token)) : null;
  } catch {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    return null;
  }
};

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getStoredUser);

  const persistUser = (nextUser) => {
    const normalizedUser = normalizeUser(nextUser);

    if (normalizedUser) {
      localStorage.setItem(USER_KEY, JSON.stringify(normalizedUser));
    } else {
      localStorage.removeItem(USER_KEY);
    }

    setUser(normalizedUser);
    return normalizedUser;
  };

  const syncCurrentUser = useCallback(async () => {
    const token = localStorage.getItem(TOKEN_KEY);

    if (!token) {
      return null;
    }

    try {
      const { data } = await api.get("/auth/me");
      return persistUser(data);
    } catch {
      localStorage.removeItem(TOKEN_KEY);
      localStorage.removeItem(USER_KEY);
      setUser(null);
      return null;
    }
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      syncCurrentUser();
    }, 0);

    return () => clearTimeout(timeoutId);
  }, [syncCurrentUser]);

  const login = async (authData) => {
    const token = typeof authData === "string" ? authData : authData?.token;

    if (!token) {
      return null;
    }

    localStorage.setItem(TOKEN_KEY, token);

    const immediateUser =
      typeof authData === "string" ? jwtDecode(token) : authData;

    persistUser(immediateUser);

    const syncedUser = await syncCurrentUser();
    return syncedUser || normalizeUser(immediateUser);
  };

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, syncCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }

  return context;
};
