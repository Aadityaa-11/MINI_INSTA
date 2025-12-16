const Post = require("../Models/Post");
const User = require("../Models/User");

// const cloudinary = require("../config/cloudinary");

// CREATE POST W
exports.CreatePost = async (req, res) => {
  try {
    console.log("Inside CreatePost");

    const { Caption } = req.body;
    const UserId = req.

    //  multer single file
    if (!req.file) {
      return res.status(400).json({
        success: false,
        message: "Image is required",
      });
    }

    // multer gives file here
    const imagePath = req.file.path;

    //  If using cloudinary
    // const uploadResult = await cloudinary.uploader.upload(imagePath, {
    //   folder: "TechZone",
    // });

    const post = await Post.create({
      image: imagePath, // or uploadResult.secure_url
      Caption,
      user: req.userId,
    });

    return res.status(201).json({
      success: true,
      message: "Post uploaded successfully",
      post,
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
    await Post.findByIdAndUpdate(req.params.id, {
      $addToSet: { likes: req.userId },
    });
    res.json({ message: "Post liked" });
  } catch (error) {
    res.status(500).json({ message: error.message });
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
      .populate("User" , "image Caption Likes Comments ")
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
