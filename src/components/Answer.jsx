import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

export default function Answer() {
  const [ answer , setAnswer] = useState({
    title:"", author:"", description:"" 
  })

  const navigate = useNavigate()
  const handleAnswer = async(e)=>{
e.preventDefault();
try{
const response = await fetch("http://localhost:5000/api/ans/answer", {
   method:"POST",
   headers:{"Content-Type": "application/json"},
   body:JSON.stringify(answer)
})
const data = await response.json()
if(data.success){
  alert(data.message);
  navigate("/success");
}
else{
  console.error("error in answer fetch method")
}
}
catch(error){
console.error(error , "error in answer fetch method")
}
  }




  return (
    <div>
      <h2>Answer page</h2>
      <form onSubmit={handleAnswer}>

<input type="text" name="title" 
placeholder='Title'
value={answer.title}
onChange={(e)=>setAnswer({...answer ,title:e.target.value})} />

<input type="text" name="author" 
placeholder='Author'
value={answer.author}
onChange={(e)=>setAnswer({...answer ,author:e.target.value})} />

<input type="text" name="description" 
placeholder='Description'
value={answer.description}
onChange={(e)=>setAnswer({...answer ,description:e.target.value})} />

<button type='submit'>submit</button>

      </form>
      
    </div>
  )
}
