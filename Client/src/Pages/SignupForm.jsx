import { useState } from "react";
import API from "../api/axios";
import { useNavigate, Link } from "react-router-dom";
import {Signup} from "../Services/Operations/AuthApi"
import toast from "react-hot-toast";

export default function SignupForm() {
  const [ProfilePic , setProfilePic] = useState(null)
  const [form, setForm] = useState({ Name: "", EmailId: "", Password: "" , ConfirmPassword: ""});
   const [preview, setPreview] = useState(null);
  const navigate = useNavigate();

  console.log("Form Data is " , form , ProfilePic)

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    setProfilePic(file);
    setPreview(URL.createObjectURL(file));
  };
  const handleSubmit = async (e) => {
    e.preventDefault();

      if (form.Password !== form.ConfirmPassword) {
      toast.error("Passwords do not match");
      return;
    }

    // IMPORTANT: FormData
    const formData = new FormData();
    formData.append("Name", form.Name);
    formData.append("EmailId", form.EmailId);
    formData.append("Password", form.Password);
    formData.append("ProfilePic", ProfilePic);
        console.log("FormData values:");
      for (let pair of formData.entries()) {
        console.log(pair[0], pair[1]);
      }

    await Signup(formData , navigate)
    
  };

  return (
    <div className="flex h-screen justify-center items-center bg-gray-50 rounded-md">
      <form onSubmit={handleSubmit} className="w-96 bg-white p-6 rounded border">
        <h2 className="text-2xl font-bold mb-4 text-center">Sign Up</h2>

          {/*  PROFILE IMAGE */}
          <div className="flex justify-center mb-4">
            <label htmlFor="profilePic" className="cursor-pointer relative">
              <div className="w-28 h-28 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center overflow-hidden">
                {preview ? (
                  <img
                    src={preview}
                    alt="profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <span className="text-gray-500 text-sm text-center">
                    Click to<br />Upload
                  </span>
                )}
              </div>

              
              <div className="absolute bottom-1 right-1 bg-blue-500 text-white w-6 h-6 rounded-full flex items-center justify-center">
                +
              </div>
            </label>

            {/* Hidden input */}
            <input
              type="file"
              id="profilePic"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
            />
          </div>
        <label htmlFor="ProfilePic" className=" flex justify-center">Profile Pic</label>
         
        <label htmlFor="Name" className="font-semibold font-md">Name</label>
        <input name="Name" placeholder="Enter Your Name" className="w-full border p-2 mb-3 rounded-md" onChange={handleChange} />
        
        <label htmlFor="email" className="font-semibold font-md">Email Id</label>
        <input name="EmailId" placeholder="Email" className="w-full border p-2 mb-3 rounded-md" onChange={handleChange} />
        

        <label htmlFor="Password" className="font-semibold text-sm ">Password</label>
        <input type="password" name="Password" placeholder="Enter Your Password" className="w-full border p-2 mb-4 rounded-md" onChange={handleChange} />

        <label htmlFor="ConfirmPassword">Confirm Password</label>
        <input type="password" name="ConfirmPassword" className="w-full border p-2 mb-2 rounded-md" placeholder="Enter Confirm Password" onChange={handleChange}/>
        
       
        <button className="w-full bg-blue-500 text-white py-2 rounded">Sign Up</button>
        <p className="text-center mt-3 text-sm">Already have an account? <Link to="/login" className="text-blue-500 font-semibold">Login</Link></p>
      </form>
    </div>
  );
}
