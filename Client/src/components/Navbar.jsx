import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Profile from "../Pages/Profile";

import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";


export default function Navbar() {

const navigate = useNavigate()
  const { user , token, logout } = useContext(AuthContext);

  // console.log("token in navbar" , token )

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <Link to="/Home" className="text-xl font-bold">Mini Instagram</Link>
      

        <div className="flex space-x-5">
            <Link to="/">Home</Link>
            <Link to="/feed"> Feed </Link>
            <Link to="/create"> Add Post </Link>
            <Link to="/contactus">Contact us</Link>
        </div>

        <div className="flex gap-x-5">
          {
            token ? (
              <div className="flex gap-x-5 ">
                  
                  <button onClick={() => logout(navigate)}  >Logout</button>
                  <div className="rounded-full w-10 ">
                  <Link to={`/profile/${user?._id}`} >
      
                        <img src={`http://localhost:4000/${user.ProfilePic}`|| `https://ui-avatars.com/api/?name=${user?.Name}`}
                        className="rounded-full border-2 border-black h-10 w-12"  />
    
                  </Link>
                   </div>
              </div>
            )
            : (
              <div className="flex gap-x-5 ">
                <Link to="/login">
                    <button>Login</button>
                </Link>

                <Link to="/signup">
                    <button>Signup</button>
                </Link>
              </div>
            )
          }
        
      </div>
    </nav>
  );
}
