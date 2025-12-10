const mongoose=require('mongoose')

const postshema= new mongoose.Schema({

title:{
    type:String,
    require:[true,"Title of the blog"]
},
content:{
    type:String,
    require:true
},
author:{
    type:String
},
status:{
    type:String,
    enum:['Draft','Published','Archived'],
    default:'Draft'
},
publishedAt:{
      type: Date,
    default: Date.now 
},
authorid:{
    type:String,
    require:true
}

})

const post= mongoose.model('post',postshema)

module.exports=post 