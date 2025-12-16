import { createContext, useState } from "react";
import toast from "react-hot-toast";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const[token , setToken] = useState( localStorage.getItem("token"))
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const login = (data) => {
    setToken(data.Token)
    setUser(data.user);
    localStorage.setItem("token", data.Token);
    localStorage.setItem("user", JSON.stringify(data.user));
    
    console.log("token in authContext" , data.Token)
  };

  const logout = () => {
    setToken(null)
    setUser(null);
    localStorage.clear();
    toast.success("Logout Successfull")
    
  };

  return (
    <AuthContext.Provider value={{token , user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
