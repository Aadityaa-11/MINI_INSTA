import { FaHeart, FaRegHeart, FaRegComment, FaShare } from "react-icons/fa";
import API from "../api/axios";
import { useState } from "react";
import { useContext } from "react";
import { LIKE_UNLIKE_POST } from "../Services/Operations/PostApi";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function PostCard({ post }) {
  const {user} = useContext(AuthContext)
const [liked, setLiked] = useState(
  post?.Likes?.includes(user?._id)
);
const [likesCount, setLikesCount] = useState(post?.Likes?.length || 0);


// const[Follow , setFollow] = useState(
//   user?.Following?.includes
// )

  
  const navigate = useNavigate()

  const likePost = async (e) => {
    e.stopPropagation()
    try {
      await LIKE_UNLIKE_POST(post._id);
      setLiked(!liked);
      setLikesCount((prev) => (liked ? prev - 1 : prev + 1));
    } catch (err) {
      console.error(err);
    }
  };

  // const gotoPost = () =>{
  //   navigate(`/post/${post._id}`)
  // }

  return (
    <div className="border rounded-lg mb-6 bg-white shadow-sm"
       >   {/* click anywhere in the post  */}

      {/* USER HEADER */}
      <div className="flex items-center gap-3 p-3" >

        <div className="flex items-center gap-x-3">
          <img
            src={
              post?.User?.ProfilePic
                ? `http://localhost:4000/${post?.User?.ProfilePic}`
                : `https://ui-avatars.com/api/?name=${post?.User?.Name}`
            }
            alt="profile"
            className="w-10 h-10 rounded-full object-cover border-black border-1"
          />
          <span className="font-semibold">
            {post?.User?.Name || "Unknown User"}
          </span>
        </div>

        <div></div>

      </div>

      {/*if POST IMAGE */}
      <img
        src={`http://localhost:4000/${post?.Image}`}
        alt="post"
        className="w-full max-h-[500px] object-cover rounded-md p-2"
      />

      {/* ACTION BUTTONS */}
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

        <p className="font-semibold text-md ">
          {post?.Caption}
        </p>

        {/* COMMENTS */}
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
