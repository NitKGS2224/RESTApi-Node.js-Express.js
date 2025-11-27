import express from "express"
import cors from "cors"
import router from "./routes/router.js"
import postRoute from "./routes/postRoute.js"
const app = express()

app.use(cors({
  origin: "*",
  method: ["GET", "POST"]

}))

app.use(express.json())

app.use("/api", router)

app.use("/api/post", postRoute)

app.use("/api/ques", postRoute)

app.use("/api/ans", postRoute);


let PORT = 5000

app.listen(PORT, () => {
  console.log(`server is running localhost://:${PORT}`)
})