import { BrowserRouter, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./Context/AuthContext";
import Navbar from "./components/Navbar";
import Login from "./Pages/LoginForm";
import Signup from "./Pages/SignupForm";
import Feed from "./Pages/Feed";
import CreatePost from "./Pages/CreatePost";
import Profile from "./Pages/Profile";
import {Toaster} from "react-hot-toast"
import LoginForm from "./Pages/LoginForm";
import Home from "./Pages/Home";
import Contactus from "./Pages/Contactus";
import PostCard from "./components/PostCard";

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Toaster />
        <Navbar />

        <Routes>
          <Route path="/"  element={<Home/>}/>
          <Route path="/feed" element={<Feed/>} />
          {/* <Route path="/post/:postId" element={<PostCard/>} /> */}
          <Route path="/login" element={<LoginForm />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/create" element={<CreatePost />} />
          <Route path="/contactus" element={<Contactus/>} />
          <Route path="/profile/:id" element={<Profile />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}
