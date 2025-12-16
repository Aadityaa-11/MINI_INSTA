import { useContext, useEffect, useState } from "react";
import PostCard from "../components/PostCard";
import { apiConnector } from "../Services/apiconnector";
import { AuthContext } from "../Context/AuthContext";
import { GETALLPOSTS } from "../Services/Operations/PostApi";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  const FetchPosts = async () => {

    const Response = await GETALLPOSTS();
    setPosts(Response?.data?.Posts)
  };

  useEffect(() => {
    FetchPosts();
  }, []);

  console.log("Posts inside feed component" , posts)

  return (
    <div className="max-w-xl mx-auto mt-6">
      {posts.map((post) => (
        <PostCard key={post._id} post={post} />
      ))}
    </div>
  );
}
