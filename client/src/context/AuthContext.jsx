import axios from "axios";
import { createContext, useContext, useState } from "react";
import { login, register } from "../components/apis/allApis";

const AuthContext = createContext();

const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
};

const AuthProvider = ({ children }) => {
  // Restore token & user from localStorage
  const [token, setToken] = useState(() => {
    const localToken = localStorage.getItem("token");
    if (localToken) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${localToken}`;
      return localToken;
    }
    return null;
  });

  const [user, setUser] = useState(() => {
    const localUser = localStorage.getItem("user");
    return localUser ? JSON.parse(localUser) : null;
  });

  const userRegister = async ({ email, name, password }) => {
    try {
      const res = await axios.post(register, { email, name, password });
      setUser(res.data.user);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setToken(res.data.token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;
      console.log("Registered user:", res.data.user);
    } catch (error) {
      console.error("Error registering user:", error.response?.data || error.message);
    }
  };

  const userLogin = async ({ email, password }) => {
    try {
      const res = await axios.post(login, { email, password });
      setUser(res.data.user);
      localStorage.setItem("token", res.data.token);
      localStorage.setItem("user", JSON.stringify(res.data.user));
      setToken(res.data.token);
      axios.defaults.headers.common["Authorization"] = `Bearer ${res.data.token}`;
      console.log("Logged in user:", res.data.user);
    } catch (error) {
      console.error("Error logging in user:", error.response?.data || error.message);
    }
  };

  const logOut = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    delete axios.defaults.headers.common["Authorization"];
    setUser(null);
    setToken(null);
  };

  const value = {
    user,
    token,
    userRegister,
    userLogin,
    logOut
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export { AuthProvider, useAuth };
