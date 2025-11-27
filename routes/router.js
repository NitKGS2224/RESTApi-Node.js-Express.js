import { Router } from "express";

const router = Router();



router.get("/hello" ,(req ,res)=>{
  res.json({message:" hey...! this route go Hello "})
})

router.get("/loginpage" , (req ,res)=>{
  res.json({message:"hey this login page"})
})

router.get("/signup", (req ,res)=>{
  res.json({message:"this is signup page"})
})

router.get("/post" , (req ,res)=>{
  res.json({message:"hello from post router from the  backend"})
})





export default router