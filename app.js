const express=require('express')
const dotenv=require('dotenv')
const app=express()
const mongoose=require('./config/mongoose')
const authRouter=require('./router/authRoutes')
const postRouter=require('./router/posts')
const adminRouter=require('./router/admin')
const dashboardRouter=require('./router/dashbord')
dotenv.config()

app.use(express.json())

app.use('/api/auth',authRouter)
app.use('/api',postRouter)
app.use('/api',adminRouter)
app.use('/api',dashboardRouter)

app.listen(process.env.PORT,()=>{
    console.log("server is running");
    
})