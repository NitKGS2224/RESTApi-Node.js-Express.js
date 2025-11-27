import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const CreatePage = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const handlePostButton = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/post/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        navigate("/success");
      } else {
        console.error("Error:", data.message);
        alert("Failed to create post");
      }
    } catch (error) {
      console.error("Error in handlePostButton in Create Page:", error);
      alert("Something went wrong");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Create Post</h2>

      <form onSubmit={handlePostButton}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <input
          type="text"
          name="description"
          placeholder="Description..."
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        <br /><br />
        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default CreatePage;
