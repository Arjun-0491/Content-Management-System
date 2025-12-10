
const jwt=require("jsonwebtoken")


  exports.authorization=async(req,res)=>{
    try {
       const authheder=req.headers.authorization
      const authcheck =  authheder.split(' ')
         const token=authcheck.length ==2 ?
         authcheck[1]:
         authheder 
         const jwtverify= jwt.verify(token,process.env.JWT_SECRET)
        
          return jwtverify


    } catch (error) {
         res.status(500).json({message:error.message})
    }
  }
