const User = require("../Models/User")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")

// Signup
exports.Signup = async(req, res) => {

    try{
        
        // extracting the data
        const {Name , EmailId  , Password , ConfirmPassword} = req.body
        const{ProfilePicture} = req.file

        // validation 
        if(!Name || !EmailId  || !Password || !ConfirmPassword){
           return res.status(500).json({
            success : false,
            message : "All fields are required"
           })
        }

        if (Password !== ConfirmPassword) {
        return res.status(400).json({
            success: false,
            message: "Passwords do not match",
        })
       }

        // check use already exists 
        const ExistingUser = await User.findOne({EmailId})
        if(ExistingUser){
            return res.status(400).json({
                success:false ,
                message : "User already Exists"
            })
        }

        // upload to cloudinary 
        let Imageurl = ""
        if(ProfilePicture){
            const uploadedImage = await cloudinary.uploader.upload(ProfilePicture.path , {
                folder : "TechZone"
            })
            Imageurl = uploadedImage.secure_url
        }

        const hashedPassword = await bcrypt.hash(Password , 10)

        // db me entry
        const user = await User.create({
            Name , 
            EmailId,
            Password : hashedPassword,
            ProfilePic: req.file ? req.file.path : "",
        })

        return res.status(200).json({
            success : true,
            message : "User Created Successfully"
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}

exports.Login = async(req , res) => {

    try{
        const {EmailId , Password} = req.body

        // validate
        if(!EmailId || !Password){
            return res.status(200).json({
                success : false,
                message : "All fields are required"
            })
        }

    

        const user = await User.findOne( {EmailId})
        if(!user){
            return res.status(400).json({
                success : false , 
                message : "User not Found"
            })
        }
        console.log("User is " , user)

        // password match karo 
        const isMatch = await bcrypt.compare(Password , user.Password)
        if(!isMatch){
            return res.status(400).json({
                success:false,
                message :`Invalid Credentials`
            })
        }

        const Token = jwt.sign (
            {_id : user._id},
            process.env.JWT_SECRET,
            { expiresIn : "7d"}
        )
        // user.Token = Token

        return res.status(200).json({
            success : true,
            message : "Login Successfull",
            user , 
            Token
        })

    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message
        })

    }
}