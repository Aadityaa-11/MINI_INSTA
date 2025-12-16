import { FaHeart, FaRegHeart, FaRegComment, FaShare } from "react-icons/fa";
import API from "../api/axios";
import { useState } from "react";
import { useContext } from "react";
import { LIKEPOST } from "../Services/Operations/PostApi";
import { AuthContext } from "../Context/AuthContext";

export default function PostCard({ post }) {
  const [liked, setLiked] = useState(false);
  const [likesCount, setLikesCount] = useState(post?.likes?.length || 0);

  const {user} = useContext(AuthContext)

  const likePost = async () => {
    try {
      await LIKEPOST(`/posts/${post._id}/like`);
      setLiked(!liked);
      setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="border rounded-lg mb-6 bg-white shadow-sm">

      {/* USER HEADER */}
      <div className="flex items-center gap-3 p-3">
        <img
          src={
            post?.user?.profilePic
              ? `http://localhost:4000/${post.user.profilePic}`
              : `https://ui-avatars.com/api/?name=${user?.Name}`
          }
          alt="profile"
          className="w-10 h-10 rounded-full object-cover"
        />
        <span className="font-semibold">
          {user?.Name || "Unknown User"}
        </span>
      </div>

      {/*if POST IMAGE */}
      <img
        src={`http://localhost:4000/${post.image}`}
        alt="post"
        className="w-full max-h-[500px] object-cover"
      />

      {/* 🔹 ACTION BUTTONS */}
      <div className="flex items-center gap-4 p-3 text-xl">
        <button onClick={likePost}>
          {liked ? (
            <FaHeart className="text-red-500" />
          ) : (
            <FaRegHeart />
          )}
        </button>

        <button>
          <FaRegComment />
        </button>

        <button>
          <FaShare />
        </button>
      </div>

      {/*  POST DETAILS */}
      <div className="px-3 pb-3 text-sm">
        <p className="font-semibold mb-1">
          {likesCount} likes
        </p>

        <p>
          <span className="font-semibold mr-2">
            {post?.user?.username}
          </span>
          {post.caption}
        </p>

        {/* 🔹 COMMENTS */}
        {post?.comments?.length > 0 && (
          <div className="mt-2 space-y-1">
            {post.comments.map((c) => (
              <p key={c._id}>
                <span className="font-semibold mr-1">
                  {c.user?.username}
                </span>
                {c.text}
              </p>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
