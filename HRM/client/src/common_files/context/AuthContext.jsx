import { createContext, useContext, useState, useEffect } from "react";
import { jwtDecode } from "jwt-decode";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // Auto-login if token exists
  useEffect(() => {
    const token = localStorage.getItem("token");
   if (token) {
  const decoded = JSON.parse(atob(token));  // decode your fake token
  setUser(decoded);
}

  }, []);

  const login = async (username, password, rememberMe, role) => {

    // ------------ API CALL ------------
    // Replace this with your real API
    // API must return: { token }
    const fakeToken = btoa(
      JSON.stringify({
        username,
        role: username === "admin" ? "HR_ADMIN" : "EMPLOYEE",
      })
    );
    //-----------------------------------

    localStorage.setItem("token", fakeToken);

    const decoded = JSON.parse(atob(fakeToken));
    setUser(decoded);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
