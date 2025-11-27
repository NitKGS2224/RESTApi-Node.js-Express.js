import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

export default function HelloPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const helloHandle = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/post/hello", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title, description }),
      });

      if (!response.ok) {
        throw new Error(`Server error: ${response.status}`);
      }

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        navigate("/success");
      } else {
        console.error("Error:", data.message);
        alert("Failed to create post");
      }
    } catch (error) {
      console.error("Error in helloHandle in HelloPage:", error);
      alert("Something is wrong. Please try again later.");
    }
  };

  return (
    <div style={{ textAlign: "center", marginTop: "50px" }}>
      <h2>Hello Page</h2>
      <form onSubmit={helloHandle}>
        <input
          type="text"
          name="title"
          placeholder="Title..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <br /><br />
        <textarea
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
}
