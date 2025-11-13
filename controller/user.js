const bcrypte=require('bcrypt')
const users=require('../model/user')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')

exports.register= async(req,res)=>{

    try {
        const {name,email,password,role,createdAt}=req.body

        const check=await users.findOne({password:password})
if(!check){
const hashedpassword= await bcrypte.hash(password,10)
const newuser=await users.create({
    name,  
    email,
    password:hashedpassword,
    role,
    createdAt
    
})
return res.status(200).json({message:"creation successful",newuser})
}else{
  return res.status(405).json({message:"creation unccessful!!!!!!"})  
}

    } catch (error) {
          return res.status(500).json({messsage:"server error"})  
    }


}

exports.login=async (req,res) => {
    
    try {
        const dbcheck =await users.findOne({email:req.body.email})
        const passwordcheck= await bcrypte.compare(req.body.password,dbcheck.password )

        if(!passwordcheck){
  return res.status(401).json({message: "Invalid Password!"})
}
if(passwordcheck){
  const token=jwt.sign({id:dbcheck.id},process.env.API_SECRET,{
    expiresIn: "2 days"
  })
  return res.status(200).json({message:"Login successfull",token})

}


    } catch (error) {
         return res.status(500).json({ message: "Something went wrong" });
    }
}

