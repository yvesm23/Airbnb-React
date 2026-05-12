import { createContext, useContext, useState, useEffect, type ReactNode } from "react";

interface User {
  id: string;
  name: string;
  email: string;
  avatar: string;
  role: "guest" | "host" | "admin";
}

interface AuthContextType {
  user: User | null;
  token: string | null;
  isAuthenticated: boolean;
  login: (email: string, password: string, role?: "guest" | "host" | "admin") => Promise<boolean>;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem("user");
      }
    }
    if (storedToken) {
      setToken(storedToken);
    }
  }, []);

  // Generate a simple JWT-like token (in a real app, this would come from your backend)
  const generateToken = (user: User): string => {
    const header = btoa(JSON.stringify({ alg: "HS256", typ: "JWT" }));
    const payload = btoa(JSON.stringify({
      id: user.id,
      email: user.email,
      role: user.role,
      exp: Math.floor(Date.now() / 1000) + 60 * 60 * 24 // 24 hours expiration
    }));
    const signature = btoa(`${header}.${payload}.secret`); // Simplified signature
    return `${header}.${payload}.${signature}`;
  };

  const login = async (email: string, password: string, role: "guest" | "host" | "admin" = "guest"): Promise<boolean> => {
    await new Promise((resolve) => setTimeout(resolve, 800));
    if (email && password) {
      let userRole = role;
      if (email === "admin@liston.com" && password === "admin123") {
        userRole = "admin";
      }
      const newUser: User = {
        id: "1",
        name: email.split("@")[0],
        email,
        avatar: "https://images.unsplash.com/flagged/photo-1558954157-7104f14c2ecc?w=1080&fit=crop",
        role: userRole,
      };
      setUser(newUser);
      
      // Generate and store token
      const token = generateToken(newUser);
      setToken(token);
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(newUser));
      return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  };

  return (
    <AuthContext.Provider value={{ user, token, isAuthenticated: !!user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

