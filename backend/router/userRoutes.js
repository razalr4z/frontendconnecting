const express=require('express')
// const app=express()
const router=express.Router()

const{login,register,Refresh,Logout}=require("../controller/userController")


router.post('/login',login)
router.post('/register',register)
router.post('/Refresh',Refresh)
router.post('/Logout',Logout)
module.exports=router