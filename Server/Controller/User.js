const User = require("../Models/User")

// Follow User
exports.FollowUser = async(req ,res) => {
    try{

        const UserToFollow = await User.findById(req.params.id)
        const CurrentUser = await User.findById(req.userId)

        if(!UserToFollow.Followers.includes(req.userId)){
            CurrentUser.Followers.push(req.params.id)
            UserToFollow.Following.push(req.userId)

        await CurrentUser.save();
        await UserToFollow.save();
        }
        
        return res.status(200).json({
            success : true,
            message : `User Followed`
        })
        

    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message
        })

    }
}

exports.UnFollowUser = async(req , res) => {
    try{
        await User.findByIdAndUpdate(req.params.id , {
            $pull : {Followers : req.userId}
        })

        await User.findByIdAndUpdate(req.userId , {
            $pull : { Following : req.params.id}
        })

        return res.status(200).json({
            success : true,
            message : "User Unfollow Successfully"
        })

    }catch(error){
        return res.status(500).json({
          success : false,
          message : error.message
       })

    }
       
}


// get User Profile 
exports.GetProfile = async(req , res) => {
    try{
        const user = await User.findById(req.params.id)
                    .select("Password")
                    .populate("Followers Following")

        return res.status(401).json({
            success:true,
            message : "User fetch successfully",
            user
        })
    }catch(error){
        return res.status(500).json({
            success : false,
            message : error.message
        })
    }
}