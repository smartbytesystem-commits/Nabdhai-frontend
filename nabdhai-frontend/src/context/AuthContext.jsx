import { createContext, useContext, useState } from "react";
import { authApi } from "../api/authApi";
import { TOKEN_KEY, USER_KEY, LAST_TRIAGE_KEY } from "../utils/constants";
import { attachGuestTriage } from "../utils/guestTriage";

const AuthContext = createContext(null);

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [user, setUser] = useState(readStoredUser);

  const persistSession = ({ token, ...userData }) => {
    localStorage.setItem(TOKEN_KEY, token);
    localStorage.setItem(USER_KEY, JSON.stringify(userData));
    return userData;
  };

  const completeLogin = async (response) => {
    const userData = persistSession(response);

    if (userData.role === "Patient") {
      try {
        await attachGuestTriage();
      } catch {
        // الفشل غير مانع: صفحة الحجز تعرض زر حفظ يدوي
      }
    }

    setUser(userData);
    return userData;
  };

  const login = async (credentials) =>
    completeLogin(await authApi.login(credentials));

  const register = async (payload) =>
    completeLogin(await authApi.registerPatient(payload));

  const logout = () => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    sessionStorage.removeItem(LAST_TRIAGE_KEY);
    setUser(null);
  };

  const value = { user, isAuthenticated: !!user, login, register, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
}
