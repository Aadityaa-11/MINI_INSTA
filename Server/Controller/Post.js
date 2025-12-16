const Post = require("../Models/Post");
const User = require("../Models/User");

// const cloudinary = require("../config/cloudinary");

// CREATE POST 
exports.CreatePost = async (req, res) => {
  try {
    console.log("Inside CreatePost");

    const { Caption } = req.body;
    const UserId = req.userId
    // multer only req.file

    //  multer single file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // multer gives file here
    const ImagePath = `uploads/${req.file.filename}`
    

    //  If using cloudinary
    // const uploadResult = await cloudinary.uploader.upload(imagePath, {
    //   folder: "TechZone",
    // });

    const newPost = await Post.create({
      Image: ImagePath, // or uploadResult.secure_url
      Caption,
      User : UserId
    });

    return res.status(201).json({
      success: true,
      message: "Post uploaded successfully",
      post : newPost,
    });

  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};



// Like post
exports.LikePost = async (req, res) => {
  try {

    const postId = req.params.id 
    const UserId = req.userId

    // find the post 
    const post = await Post.findById(postId)
    if(!post){
      return res.status(404).json({
        success:false,
        message:"Post not found"
      })
    }

    // check if user already liked the post 
    const index = post.Likes.findIndex(
      (id) => id.toString() === UserId.toString()
    );
    console.log("index inside like post server" , index)

    if(index == -1){
      post.Likes.push(UserId)
      await post.save()
      return res.status(200).json({
        success : true,
        message: "Post Liked Successfull",
        Likes : post.Likes
      })
    }else{
      // already liked -> remove like
      post.Likes.splice(index , 1)
      await post.save()
        return res.status(200).json({
        success : true,
        message: "Post unLiked Successfull",
        Likes : post.Likes
      })

    }
    
  } catch (error) {
    return res.status(500).json({ 
      success:false,
      message: error.message 
    });
  }
};

// Unlike post
exports.unlikePost = async (req, res) => {
  try {
    await Post.findByIdAndUpdate(req.params.id, {
      $pull: { likes: req.userId },
    });
    res.json({ message: "Post unliked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Comment on post
exports.commentPost = async (req, res) => {
  try {
    const post = await Post.findById(req.params.id);
    post.Comments.push({
      user: req.userId,
      text: req.body.text,
    });
    await post.save();

    res.json(post);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Feed
exports.getFeed = async (req, res) => {
  try {
    const user = await User.findById(req.userId);

    const posts = await Post.find()
      .populate("User" , "Name ProfilePic Caption Likes Comments ")
      .sort({ createdAt: -1 });

    res.json({
      success : true,
      message : "All Image Fetched Successfully",
      Posts : posts
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
