import { createContext, useState } from "react";
import toast from "react-hot-toast";
import {  useNavigate } from "react-router-dom";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const[token , setToken] = useState( localStorage.getItem("token"))
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user"))
  );

  const [post , setPosts] = useState([null])


  const login = (data) => {
    setToken(data.Token)
    setUser(data.user);
    localStorage.setItem("token", data.Token);
    localStorage.setItem("user", JSON.stringify(data.user));
    
    console.log("token in authContext" , data.Token)
  };

  const logout = (navigate) => {
    setToken(null)
    setUser(null);
    localStorage.clear();
    toast.success("Logout Successfull")
    navigate("/Home")
    
  };

  return (
    <AuthContext.Provider value={{token , user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
