const bcrypte=require('bcrypt')
const users=require('../model/user')
const bcrypt=require('bcrypt')
const jwt=require('jsonwebtoken')


exports.register= async(req,res)=>{

   try {
      
  const { name,email,password,role}=req.body
const exists= await users.findOne({email:email})

if (exists) {
   res.status(400).json({message:"Email already exists"})
}

const hashedpassword= await bcrypt.hash(password,10)

const newuser= new users({
   name,
   email,
   password:hashedpassword,
   role,

})
await newuser.save()
res.status(201).json({message:"registration succesful",newuser})


   } catch (error) {
   res.status(500).json({message:error.message})
   }


}

exports.login=async (req,res) => {
   
   try {
       const {email,password}=req.body
       const emailavle= await users.findOne({email:email})
if (!emailavle) {
   res.status(404).json({message:"invalid email"}) 
}

      const passwordavle= await bcrypt.compare(password,emailavle.password)
     if (!passwordavle) {
      res.status(404).json({message:"invalid password"})
     }
    const token=jwt.sign(
      {id:emailavle.id,role:emailavle.role},process.env.JWT_SECRET,{expiresIn:"5 days"}
    )
res.status(200).json({message:"login successful",token})
   } catch (error) {
      res.status(500).json({message:error.message})
   }
}  

