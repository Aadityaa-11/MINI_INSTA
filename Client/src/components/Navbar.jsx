import { useState } from "react";
import { Link } from "react-router-dom";
import Profile from "../Pages/Profile";


export default function Navbar() {
  const user = JSON.parse(localStorage.getItem("user"));

  const { IsUserLoggedIn , setIsUserLoggedIn} = useState(false)

  return (
    <nav className="flex justify-between items-center px-6 py-4 border-b bg-white">
      <Link to="/" className="text-xl font-bold">Instagram</Link>
      

        <div className="flex space-x-2">
            <Link to="/">Home</Link>
            <Link to="/create">Add Post </Link>
            <Link to="/contactus">Contact us</Link>
        </div>

        <div>
          {
            IsUserLoggedIn ? <Profile/> : (
              <div>
                <Link to="/login">
                    <button>Login</button>
                </Link>

                <Link to="/signup">
                    <button>Signup</button>
                </Link>
              </div>
            )
          }
        

        
        {user && <Link to={`/profile/${user.id}`}>Profile</Link>}
      </div>
    </nav>
  );
}
