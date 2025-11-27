import React from "react";
import { Routes, Route, BrowserRouter } from "react-router-dom";
import HomePage from "./components/HomePage";
import CreatePage from "./components/CreatePage";
import HelloPage from "./components/HelloPage";
import LoginPage from "./components/LoginPage";
import SignUp from "./components/SignUp";
import PostPage from "./components/PostPage";
import Success from "./pages/Success";
import QuestionPage from "./components/QuestionPage";
import Answer from "./components/Answer";

const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          {/* <Route path="/" element={<HelloPage />} /> */}
          {/* <Route path="/" element={<QuestionPage />} /> */}
            <Route path="/" element={<Answer></Answer>} />
          {/* <Route path="/" element={<HomePage />} />
          <Route path="/hello" element={<HelloPage />} />
       
          <Route path="/loginpage" element={<LoginPage />} />
           <Route path="/signup" element={<SignUp />} />
            <Route path="/post" element={<PostPage />} /> */}
          <Route path="/success" element={<Success />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
};

export default App;
