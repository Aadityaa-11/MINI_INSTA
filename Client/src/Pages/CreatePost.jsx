// import { useState } from "react";
import { useState } from "react";
import API from "../api/axios";
import { useNavigate } from "react-router-dom";
import { CREATEPOST } from "../Services/Operations/PostApi";

export default function CreatePost() {
  const [image, setImage] = useState(null);
  const [Caption, setCaption] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append("image", image);
    formData.append("Caption", Caption);
    await CREATEPOST(formData)
    navigate("/Home");
  };

  return (
    <div className="flex justify-center mt-10">
      <form className="w-96 border p-6 rounded">
        <input type="file" accept="image/*" onChange={(e) => setImage(e.target.files[0])} className="mb-3" />
        <input className="w-full border p-2 mb-3" placeholder="Caption" onChange={(e) => setCaption(e.target.value)} />
        <button onClick={handleSubmit} className="w-full bg-green-500 text-white py-2 rounded">Post</button>
      </form>
    </div>
  );
}
