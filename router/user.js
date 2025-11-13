const express=require('express')
const {register,login}=require('../controller/user')
const Router=express.Router()

Router.post('/create',register)

Router.post('/login',login)

module.exports=Router