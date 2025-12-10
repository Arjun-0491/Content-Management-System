const post=require('../model/post')
const {authorization}=require('../middleware/contentmangement')
const users=require('../model/user')
const { json } = require('express')

exports.summary=async (req,res) => {

    try {
          const role_jwt= await authorization(req)
         
          
          if(role_jwt.role=='Admin'){
const totalcount= await post.aggregate([
{$group:{
        _id:"$status",
        count:{$sum : 1}
    }
}
])
const totalusercount= await users.countDocuments({})
 res.status(200).json({message:"total count ",totalcount,totalusercount})

          }
    } catch (error) {
        
        res.status(500).json({message:error.message})
    }
}


exports.mystatus=async (req,res) => {
    

 try {
    
        const role_jwt= await authorization(req)
        const postcollection=await post.find({authotid:role_jwt.id})
        //console.log(`fasdnfsd${postcollection}`);
        
console.log(role_jwt);
           const userscollection=await users.find({authotid:postcollection.authorid})
           //console.log(userscollection)
const postview=await post.find()
        if(role_jwt.role=="Admin" || role_jwt.role=="Editor"){
             const conutpublish= postview.filter(value=>value.authorid==role_jwt.id && value.status=='Published').length 
                const conutDraft= postview.filter(value=>value.authorid==role_jwt.id && value.status=='Draft').length 
              
res.status(200).json({message: `published post  ${conutpublish}  Draft post  ${conutDraft}`})
 

        
        }
 } catch (error) {
    res.status(500).json({message:error.message})
 }

}


exports.recentpost=async (req,res) => {
    try {
        const role_jwt= await authorization(req)
        

        if (role_jwt.role=='Admin') {
    
            const recentlypost=await post.find().sort({ publishedAt:-1}).limit(5)
      
       

        res.status(200).json({message:'recentposts',recentlypost})
       

        }
       

    } catch (error) {
        res.status(500).json({message:error.message})
    }


}