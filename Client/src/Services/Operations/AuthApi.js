import toast from "react-hot-toast";
import { apiConnector } from "../apiconnector";
import { EndPoints } from "../API";

const { SIGNUP_API , LOGIN_API} = EndPoints

export const  Signup = async(FormData , navigate) => {

    const ToastId = toast.loading("loading.....")
    try{
        const Response = await apiConnector( "POST" , SIGNUP_API , FormData , {
            headers : {
                "Content-Type" : "multipart/form-data"
            }
        })

        if(!Response?.data?.success){
            throw new Error(Response?.data?.message || "Signup Failed")
        }

        console.log("Signup calledd ............." , Response.message)
        toast.success("Account Created Successfully")
        navigate("/login")
        return Response?.data

    }catch(error){
             console.log("SIGNUP API ERROR.........." , error.message)
            toast.error("Signup Failed")
            navigate("/signup")
    }
    toast.dismiss(ToastId)  
     
}

export const LoginUser = async(FormData , navigate) =>{
       const ToastId = toast.loading("Loding.....")
    try{
        const Response = await apiConnector("POST" , LOGIN_API , FormData)
        if(!Response){
            throw new Error("Login Failed")
        }

        console.log("Login Api Called ............" , Response)

        toast.success("login Successfull")
        navigate("/Home")
        toast.dismiss(ToastId)
        return Response
        
    }catch(error){
        console.log("Somthing Went wrong" , error.message)
        navigate("/login")
    }
    toast.dismiss(ToastId)
}