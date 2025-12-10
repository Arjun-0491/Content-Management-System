const {authorization}=require('../middleware/contentmangement')
const post=require('../model/post')
const usre=require('../model/user')

// console.log(authorization)
exports.postsview=async (req,res) => {//editor admin 
  try {
    
const user = await authorization(req); 
console.log(user)
    
    if(user.role=='Editor' || user.role=='Admin'){
  const display= await post.find()
res.status(200).json({message:"all post",display})
    }else{
        res.status(500).json({message:"not allowed this role"})
    }
  
  } catch (error) {
     res.status(500).json({message:error.message})
  }
}

exports.postcreate=async (req,res) => { //editor admin
  try {
    const{title,content,author,status}=req.body
    const user_jwt=await authorization(req)
   const userid=await usre.findById(user_jwt.id)
//console.log(userid.id)

    if(user_jwt.role=='Editor' || user_jwt.role=='Admin'){
       const newpost= new post({
title,
content,
author,
status,
authorid:userid.id


       })
        await newpost.save() 
       
       res.status(200).json({message:"post creation succesful",newpost})
    }else{
      res.status(500).json({message:"not allowed  this role"})
    }

  } catch (error) {
    res.status(500).json({message:error.message})
  }
}
  
exports.Published=async (req,res) => {
    try {
        const publishedpost=await post.find({status:'Published'}) 
        

res.status(200).json({message:publishedpost})
    } catch (error) {
        res.status(500).json({message:error.message})
    }

}

exports.single=async (req,res) => {
    try {
        const id = req.params.id
        const singleid= await post.findById(id);
if(!singleid){
    res.status(500).json({message:"id not matched"})
}
res.status(200).json({message:singleid})
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


exports.updates=async (req,res) => {
    try {
       const  userrole= await authorization(req)
      if(userrole.role=='Editor' || userrole.role=='Admin'){
       
          const {title,content,status}=req.body
        const id=req.params.id
        const updatethis= await post.updateMany({_id:id},{$set:{
          title,
          content,
           status
        }})
        res.status(200).json({message:"new update",updatethis})

      }
      
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}


exports.deleteapost=async (req,res) => {
  
  try {
   const userrole=await authorization(req)
   if(userrole.role=='Editor' || userrole.role=='Admin'){
   const id=req.params.id
const deletepost= await post.deleteOne({_id:id})
res.status(200).json({message:'delete succesful',deletepost})
   } 

  } catch (error) {
    res.status(500).json({message:error.message})
  }
}