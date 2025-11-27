import { Router } from "express";

const postRoute = Router(); 


postRoute.post("/hello", (req, res) => {
  const { title, description } = req.body;

  if (!title || !description) {
    return res
      .status(400)
      .json({ success: false, message: "All fields are required" });
  }
  console.log(" Received from frontend:", { title, description });

  res.json({
    success: true,
    message: "Post created successfully!",
    post: { title, description },
  });
});
postRoute.post("/question" ,(req ,res)=>{
  const {title , author , description}= req.body;


console.log("Recevied from fronted:" , {title ,author, description})
res.json({
  success:true,
  message:"Question create Successfully!",
  post:{title ,author ,description }
})
})

postRoute.post("/answer",(req,res)=>{
  const {title ,author , description}=req.body;
  console.log("Received from fronted :", {title , author , description})
  res.json({
    success:true,
    message:"Answer submitted successfully!",
    post:{title ,  author, description}
  })
})

export default postRoute;
