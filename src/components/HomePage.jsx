import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const HomePage = () => {
  const [message, setMessage] = useState("");
  const [create, setCreate] = useState("");
  const [loginCheck, setLoginCheck] = useState("");
  const [signup, setSignup] = useState("");
  const [post , setPost] = useState("");

  const navigate = useNavigate();

  const fetchPost = async ()=>{
    try{
      const response = await fetch("http://localhost:5000/api/post");
      const data = response.json();
      setPost(data.message)
 setTimeout(()=> navigate("/post"),1000)
    }catch(error){
      console.error("error in fetchpost")
    }
  }


  const fetchSignUp = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/signup");
      const data = await response.json();

      setSignup(data.message);
      setTimeout(() => navigate("/signup"), 1000);
    } catch (error) {
      console.error("error is SignUp Page", error);
    }
  };

  const fetchLoginPage = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/loginpage");

      const data = await response.json();
      setLoginCheck(data.message);
      setTimeout(() => navigate("/loginpage"), 1000);
    } catch (error) {
      console.error("error in login page", error);
    }
  };


  const fetchHello = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/hello");

      const data = await response.json();
      setMessage(data.message);

      setTimeout(() => navigate("/hello"), 1000);
    } catch (error) {
      console.error("error in homepage react", error);
    }
  };
  return (
    <div>
      <h2>HomePage ..</h2>
      <button onClick={fetchHello}>Get message & go to helloPage </button>
      {message && <p>{message}</p>}

   
      <br />
      <button onClick={fetchLoginPage}>GO TO LOGINPAGE</button>
      {loginCheck && <p>{loginCheck}</p>}

      <br />
      <button onClick={fetchSignUp}>Go to SignUp</button>
      {signup && <p>{signup}</p>}

      <button onClick={fetchPost}>Go to post </button>
      {post && <p>{post}</p>}
    </div>
  );
};

export default HomePage;
