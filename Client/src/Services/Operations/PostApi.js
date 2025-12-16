import { useContext } from "react";
import toast from "react-hot-toast";
import { AuthContext } from "../../Context/AuthContext";
import { apiConnector } from "../apiconnector";
import { PostEndPoints } from "../API";

const{
    CREATE_POST_API,
    GETALL_POST_API
}= PostEndPoints

// const {token} = useContext(AuthContext)
const FEED_API = "http://localhost:4000/api/Posts/feed";

export const GETALLPOSTS = async() => {

    try{
        const token = localStorage.getItem("token");
        console.log("TOken inside getAllpost" , token)
        const Response = await apiConnector("GET" , FEED_API , null , {
                    Authorization: `Bearer ${token}`,   
              }
        )

        if(!Response?.data?.success){
            throw new Error("Error in fetching feed")
        }
        return Response
    } catch (error) {
    console.error("Error fetching feed posts:", error);
    throw error;
  }
}


export const CREATEPOST = async (postData) => {
  try {
    const token = localStorage.getItem("token")
    console.log("Token inside createpost" , token)
    const response = await apiConnector(
      "POST",
      CREATE_POST_API,
      postData, // { title, content, image }
       {
            Authorization: `Bearer ${token}`,
        }
    );

    if (!response?.data?.success) {
      throw new Error("Error in creating post" );
    }
    toast.success("Post created successfully!");
    return response.data;
  } catch (error) {
    console.error("Error creating post:", error);
    toast.error("Failed to create post");
    throw error;
  }
};


// Add comment to a post
export const ADDCOMMENT = async (postId, commentData) => {
  try {
    const token = localStorage.getItem("token");

    const response = await apiConnector(
      "POST",
      `http://localhost:4000/api/Posts/${postId}/comments`,
      commentData, // { comment: "Your comment text" }
      {
        Authorization: `Bearer ${token}`,
      }
    );

    if (!response?.data?.success) {
      throw new Error("Error adding comment");
    }

    toast.success("Comment added successfully!");
    return response.data;
  } catch (error) {
    console.error("Error adding comment:", error);
    toast.error("Failed to add comment");
    throw error;
  }
};

// Get all comments for a post
export const GETCOMMENTS = async (postId) => {
  try {
    const token = localStorage.getItem("token");
    const response = await apiConnector(
      "GET",
      `${BASE_URL}/${postId}/comments`,
      null,
      { Authorization: `Bearer ${token}` }
    );

    if (!response?.data?.success) {
      throw new Error("Error fetching comments");
    }

    return response.data;
  } catch (error) {
    console.error("Error fetching comments:", error);
    toast.error("Failed to fetch comments");
    throw error;
  }
};

const BASE_URL = "http://localhost:4000/api/Posts";

// Like / Unlike a post
export const LIKE_UNLIKE_POST = async (postId) => {
  try {
    const token = localStorage.getItem("token");

    const response = await apiConnector(
      "POST",
      `${BASE_URL}/like/${postId}`,
      null, // no body needed
      {
        Authorization: `Bearer ${token}`,
      }
    );

    if (!response?.data?.success) {
      throw new Error("Error in  liking the post");
    }

    toast.success(response.data.message || "Post liked/unliked successfully!");
    return response.data; // includes message and likesCount
  } catch (error) {
    console.error("Error liking post:", error);
    toast.error("Failed to like post");
    throw error;
  }
};

