const express=require('express')
const Router=express.Router()
const {admincreate_Editor,Listallusers,deletes}=require('../controller/admin')


Router.post('/admin/users',admincreate_Editor)
Router.get ('/admin/users',Listallusers)
Router.delete('/admin/users/:id',deletes)


module.exports=Router