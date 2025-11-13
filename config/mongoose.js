const mongoose=require('mongoose')

mongoose.connect("mongodb://localhost:27017/project1").then(()=>{console.log("mongoose connected")}).catch((err)=>{
    console.log("not connect mongoose!!!!");
    
})
module.exports=mongoose