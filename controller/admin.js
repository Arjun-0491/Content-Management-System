const users=require('../model/user')
 const {authorization}=require('../middleware/contentmangement')
const bcrypt=require('bcrypt')

 exports.admincreate_Editor=async (req,res) => {
    try {
const user_rol=await authorization(req)        
if (user_rol.role=='Admin') {
    const { name, email, password, role}=req.body
    const hashedpassword= await bcrypt.hash(password,10)
   
    
    const new_Editor= await users.create({
        name,
         email,
          password : hashedpassword,
          role
    })
   return res.status(200).json({message:'creation succesful',new_Editor})
}

    } catch (error) {
        res.status(500).json({message:error.message})
    }
 }

 exports.Listallusers=async (req,res) => {
    try {
        const user_rol=await authorization(req) 
        if(user_rol.role=='Admin'){
            const allusers=await users.find()
            res.status(200).json({message:'all list ',allusers})
        }
    } catch (error) {
        res.status(500).json({message:error.message})
    }
 }

 exports.deletes=async (req,res) => {
    try {
        const id = req.params.id
        const user_rol= await authorization(req)
        if(user_rol.role=='Admin'){
        const detetesanyuser= await users.findByIdAndDelete(id)
        res.status(200).json({message:'delete succesful',detetesanyuser})
        }

    } catch (error) {
        res.status(500).json({message:error.message})
    }
 }