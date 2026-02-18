import express from 'express'
import { postComplite,checkPassword,middleware,getAll } from '../services/complaints.service.js'

export const complaint = express()

complaint.post("/complaints",async(req,res)=>{
   const result = await postComplite(req.body)
   if(Object.keys(result)[0] === "true"){
    res.json(result)
   }else{
    res.status(400)
    res.json(result)
   }
})

complaint.post("/admin/login",async(req,res)=>{
  const result = await checkPassword(req.body)
  if(Object.keys(result)[0] !== "false"){
    res.json(result)
  }else{
    if(result["false"][0] === "p"){
        res.status(401)
        res.json(result)
    }else{
          res.status(400)
        res.json(result)
    }
  }
})

complaint.get("/complaints",middleware,async(req,res)=>{ 
    res.json(await getAll())
})