const express = require("express");
const Authz = require("../Middleware/Authz");
const upload = require("../Middleware/upload")
const { 
    CreatePost,
    LikePost,
    unlikePost,
    commentPost,
    getFeed

} = require("../Controller/Post")
const router = express.Router();


router.post(
  "/createPost",
  Authz,
  upload.single("Image"), // MUST be "image"
  CreatePost
);
router.get("/feed", Authz, getFeed);
router.post("/like/:id", Authz, LikePost)
router.post("/:id/unlike", Authz, unlikePost);
router.post("/:id/comment", Authz, commentPost);

module.exports = router;
