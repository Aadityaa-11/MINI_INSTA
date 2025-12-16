import { useState, useContext } from "react"
import {useForm} from "react-hook-form"
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";
import { LoginUser } from "../Services/Operations/AuthApi";

export default function LoginForm() {

  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const{
    register,
    handleSubmit,
    reset , 
    formState : {errors}
  } = useForm()

  const SubmitloginForm = async (data) => {
   console.log("Formdata" , data)
    const Response = await LoginUser(data , navigate)
    console.log("Response " , Response)
      login(Response?.data); // save token/user
      
 
  };

  return (
    <div className="flex h-screen justify-center items-center"
    >
      <form className="w-96 p-6 border rounded" onSubmit={handleSubmit(SubmitloginForm)}>

        <h2 className="text-2xl font-bold mb-4">Login</h2>

        <label htmlFor="EmailId">Email ID </label>
        <input 
        type="email"
        name="EmailId"
        id="EmailId" 
        {...register("EmailId" , { required : true})}
        className="w-full border p-2 mb-3" 
        placeholder="Enter Email Id" />
        {
          errors.EmailId && (
            <span>Please Enter Your EmailId</span>
          )
        }

        <label htmlFor="Password">Password</label>
        <input 
        type="password" 
        name="Password"
        id="password"
        className="w-full border p-2 mb-3" 
        placeholder="Please Enter Your Password"
        {...register("Password" , {required : true})} />
        {
          errors.password && (
            <span>Please Enter Your Password</span>
          )
        }

        <button 
        type="submit"
         className="w-full bg-blue-500 text-white py-2 rounded">
          Login
        </button>
      </form>
    </div>
  );
}
