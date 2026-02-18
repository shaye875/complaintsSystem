import express from 'express'
import cors from 'cors'
import { complaint } from './src/routes/complaints.routes.js'

const app = express()

app.use(express.json())
app.use(cors())
app.use("/api",complaint)

app.listen(3000,()=>{
    console.log("server run")
})