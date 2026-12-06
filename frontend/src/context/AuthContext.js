import { Suspense, createContext, lazy, useCallback, useContext, useEffect, useState } from "react";
import axios from "axios";

const AuthModal = lazy(() => import("@/components/AuthModal"));
const AUTH_API = `${process.env.REACT_APP_BACKEND_URL}/api/auth`;
const http = axios.create({ baseURL: AUTH_API, withCredentials: true });

export function formatApiError(err) {
  const detail = err?.response?.data?.detail;
  if (detail == null) return "Something went wrong. Please try again.";
  if (typeof detail === "string") return detail;
  if (Array.isArray(detail))
    return detail.map((e) => (e && typeof e.msg === "string" ? e.msg : JSON.stringify(e))).join(" ");
  if (typeof detail.msg === "string") return detail.msg;
  return String(detail);
}

const AuthContext = createContext(null);
export const useAuth = () => useContext(AuthContext);

export function AuthProvider({ children }) {
  // null = checking, false = signed out, object = signed in
  const [user, setUser] = useState(null);
  const [modal, setModal] = useState({ open: false, mode: "login" });

  useEffect(() => {
    http
      .get("/session")
      .then((res) => setUser(res.data.user || false))
      .catch(() => setUser(false));
  }, []);

  const login = useCallback(async (payload) => setUser((await http.post("/login", payload)).data), []);
  const register = useCallback(async (payload) => setUser((await http.post("/register", payload)).data), []);
  const logout = useCallback(async () => {
    await http.post("/logout");
    setUser(false);
  }, []);
  const requestReset = useCallback((email) => http.post("/forgot-password", { email }), []);
  const resetPassword = useCallback((payload) => http.post("/reset-password", payload), []);
  const openAuth = useCallback((mode = "login") => setModal({ open: true, mode }), []);

  return (
    <AuthContext.Provider value={{ user, login, register, logout, requestReset, resetPassword, openAuth }}>
      {children}
      <Suspense fallback={null}>
        {modal.open && <AuthModal open initialMode={modal.mode} onOpenChange={(open) => setModal((m) => ({ ...m, open }))} />}
      </Suspense>
    </AuthContext.Provider>
  );
}
