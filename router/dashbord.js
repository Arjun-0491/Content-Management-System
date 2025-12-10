const express=require('express')

const Router=express.Router()
const{summary,mystatus,recentpost}=require('../controller/Dashboard')

Router.get('/dashboard/summary',summary)
Router.get('/dashboard/my',mystatus)
Router.get('/dashboard/recent-posts',recentpost)

module.exports=Router