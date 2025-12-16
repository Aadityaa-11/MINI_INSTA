import { useState } from "react";
import { Link } from "react-router-dom";
import Profile from "../Pages/Profile";

import { useContext } from "react";
import { AuthContext } from "../Context/AuthContext";


export default function Navbar() {


  const { user , token, logout } = useContext(AuthContext);

  console.log("token in navbar" , token )

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <Link to="/Home" className="text-xl font-bold">Mini Instagram</Link>
      

        <div className="flex space-x-5">
            <Link to="/Home">Home</Link>
            <Link to="/feed"> Feed </Link>
            <Link to="/create"> Add Post </Link>
            <Link to="/contactus">Contact us</Link>
        </div>

        <div className="flex gap-x-5">
          {
            token ? (
              <div className="flex gap-x-5">
                  
                     <button onClick={() => logout()} >Logout</button>
                  
                  <Link to={`/profile/${user?._id}`} >
                     <div className="rounded-full w-8">
                        <img src={user?.ProfilePicture || `https://ui-avatars.com/api/?name=${user?.Name}`}
                        className="rounded-full"  />
                     </div>
                  </Link>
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
