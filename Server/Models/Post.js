const mongoose = require("mongoose")

const PostSchema = new mongoose.Schema({
    UserName : {
        type : mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    image : {
        type : String,
        required : true
    }, 
    Caption:{
        type : String,
        required : true,
    },
    Likes : [
        {
            type : mongoose.Schema.Types.ObjectId,
            ref : "User"
        }
    ] , 
    Comments : [
        {
            type : mongoose.Schema.Types.ObjectId,
             ref : "Comment"
        }
 
    ]

})

module.exports = mongoose.model("Post" , PostSchema)