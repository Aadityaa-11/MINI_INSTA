import API from "../api/axios";

export default function PostCard({ post }) {
  const like = async () => {
    await API.post(`/posts/${post._id}/like`);
  };

  return (
    <div className="border rounded mb-6 bg-white">
      <div className="p-3 font-semibold">
        {post.user.username}
      </div>

      <img src={post.imageUrl} className="w-full" />

      <div className="p-3">
        <p className="font-semibold">{post.caption}</p>
        <button onClick={like} className="mt-2 text-red-500">
          ❤️ {post.likes.length}
        </button>
        {post.comments.map((c) => (
          <p key={c._id}><b>{c.user.username}:</b> {c.text}</p>
        ))}
      </div>
    </div>
  );
}
