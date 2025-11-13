const express=require('express')
const dotenv=require('dotenv')
const app=express()
const mongoose=require('./config/mongoose')
const userRouter=require('./router/user')

dotenv.config()

app.use(express.json())

app.use('/user',userRouter)

app.listen(process.env.PORT,()=>{
    console.log("server is running");
    
})