import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const QuestionPage = () => {
  const [question, setQuestion] = useState({
    title: "",
    description: "",
    author: "",
  });

  const navigate = useNavigate();

  const handleQuestion = async (e) => {
    e.preventDefault();

    try {
      const response = await fetch("http://localhost:5000/api/ques/question", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(question),
      });

      const data = await response.json();

      if (data.success) {
        alert(data.message);
        navigate("/success");
      } else {
        console.error("failed response api");
      }
    } catch (error) {
      console.error("error in handleQuestion in QuestionPage:", error);
    }
  };

  return (
    <div>
      <form onSubmit={handleQuestion}>
        <input
          type="text"
          name="title"
          placeholder="Title"
          value={question.title}
          onChange={(e) => setQuestion({ ...question, title: e.target.value })}
        />
        <br /><br /><br />

        <input
          type="text"
          name="author"
          placeholder="Author"
          value={question.author}
          onChange={(e) => setQuestion({ ...question, author: e.target.value })}
        />
        <br /><br /><br />

        <textarea
          name="description"
          placeholder="Description"
          value={question.description}
          onChange={(e) => setQuestion({ ...question, description: e.target.value })}
        />
        <br /><br />

        <button type="submit">Create</button>
      </form>
    </div>
  );
};

export default QuestionPage;
