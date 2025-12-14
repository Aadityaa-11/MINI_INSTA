import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import API from "../api/axios";

export default function Profile() {
  const { id } = useParams();
  const currentUser = JSON.parse(localStorage.getItem("user"));
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [isFollowing, setIsFollowing] = useState(false);

  useEffect(() => {
    fetchProfile();
    fetchUserPosts();
  }, [id]);

  const fetchProfile = async () => {
    const { data } = await API.get(`/user/${id}`);
    setUser(data);
    setIsFollowing(data.followers.some(f => f._id === currentUser.id));
  };

  const fetchUserPosts = async () => {
    const { data } = await API.get(`/posts/user/${id}`);
    setPosts(data);
  };

  const followUser = async () => { await API.post(`/user/follow/${id}`); setIsFollowing(true); fetchProfile(); };
  const unfollowUser = async () => { await API.post(`/user/unfollow/${id}`); setIsFollowing(false); fetchProfile(); };

  if (!user) return null;

  return (
    <div className="max-w-4xl mx-auto mt-8">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-2xl font-bold">{user.username}</h2>
          <div className="flex space-x-4 mt-2">
            <span><b>{posts.length}</b> posts</span>
            <span><b>{user.followers.length}</b> followers</span>
            <span><b>{user.following.length}</b> following</span>
          </div>
        </div>
        {currentUser.id !== id && (
          isFollowing
          ? <button onClick={unfollowUser} className="px-4 py-2 border rounded">Unfollow</button>
          : <button onClick={followUser} className="px-4 py-2 bg-blue-500 text-white rounded">Follow</button>
        )}
      </div>

      <div className="grid grid-cols-3 gap-4">
        {posts.map(post => <img key={post._id} src={post.imageUrl} className="w-full h-48 object-cover" />)}
      </div>
    </div>
  );
}
