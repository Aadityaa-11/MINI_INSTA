const mongoose = require("mongoose")

const UserSchema = new mongoose.Schema({
    ProfilePicture : {
        type : String,
    },
    Name : {
        type: String,
        required: true,
    },
    EmailId : {
        type : String , 
        required : true,
    }, 
    Password : {
        type : String , 
        required : true,
    },
    ConfirmPassword : {
        type : String,
        
    },
    Followers : [
        {
        type : mongoose.Schema.Types.ObjectId , 
        ref : "User",
        }
    ],
    Following : [
        {
            type : mongoose.Schema.Types.ObjectId , 
            ref : "User"
        }
    ]
} )

module.exports = mongoose.model("User" , UserSchema)