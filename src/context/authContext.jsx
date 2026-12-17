
import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("loggedInUser") || "null");
    } catch {
      return null;
    }
  });

  const login = (userData) => {
    localStorage.setItem("loggedInUser", JSON.stringify(userData));

    const profileKey = `userProfile_${encodeURIComponent(
      userData.email.toLowerCase()
    )}`;

    // Create a profile for this account if one doesn't exist.
    if (!localStorage.getItem(profileKey)) {
      localStorage.setItem(profileKey, JSON.stringify(userData));
    }

    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem("loggedInUser");
    setUser(null);
  };

  useEffect(() => {
    const handleStorageChange = (event) => {
      if (event.key === "loggedInUser") {
        try {
          setUser(JSON.parse(event.newValue || "null"));
        } catch {
          setUser(null);
        }
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
