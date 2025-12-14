import { useEffect, useState } from "react";
import API from "../api/axios";
import PostCard from "../components/PostCard";

export default function Feed() {
  const [posts, setPosts] = useState([]);

  useEffect(() => {
    API.get("/posts/feed").then(res => setPosts(res.data));
  }, []);

  return (
    <div className="max-w-xl mx-auto mt-6">
      {posts.map(post => <PostCard key={post._id} post={post} />)}
    </div>
  );
}
