const mongoose =require("mongoose")


const userschema=new mongoose.Schema({

name:{
type:String,
require:true
},
email:{
type:String,
required: true
,
unique:true
},
password:{
type:String,
require:true,
},

role:{
type:String,
require:true,
enum:[ 'Admin','Editor', 'Guest'],
 default: "Guest"
},
  createdAt: {
    type: Date,
    default: Date.now
  },
  
})


const users= mongoose.model('users',userschema)

module.exports=users
