const express=require('express')

const router=express.Router()
const{postsview,postcreate,Published,single,updates,deleteapost}=require('../controller/post')

router.get('/posts/my',postsview)
router.get('/posts',Published)
router.get('/posts/:id',single)
router.post('/posts',postcreate)
router.put('/posts/:id',updates)
router.delete('/posts/:id',deleteapost)

module.exports=router



