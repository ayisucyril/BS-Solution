import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext(null);

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const stored = localStorage.getItem("bms_user");
    if (stored) setUser(JSON.parse(stored));
    setLoading(false);
  }, []);

  const login = (credentials) => {
    // Mock login — replace with API call
    const mockUser = {
      id: "usr_001",
      name: "Alex Johnson",
      email: credentials.email,
      role: "Admin",
      tenantId: "tenant_001",
      balance: 1250.00,
      apiKey: "bms_live_sk_abc123def456",
    };
    setUser(mockUser);
    localStorage.setItem("bms_user", JSON.stringify(mockUser));
    return mockUser;
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("bms_user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
};
