import express from "express"
import cors from "cors"
import authRouter from "./routes/authRoutes.js"

const app = express()

app.use(cors({
  origin: "http://localhost:5173",
}))
app.use(express.json())

app.use('/auth',authRouter)

app.listen('8080', ()=> {
  console.log("Port is open at 8080.")
})