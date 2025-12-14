const mongoose = require("mongoose")

const CommentSchema = new mongoose({
    User:{
        type: mongoose.Schema.Types.ObjectId,
        ref : "User"
    },
    text : {
        type: String,
        required : true,
    }, 
    
})

module.export = mongoose.model("Comment" , CommentSchema)