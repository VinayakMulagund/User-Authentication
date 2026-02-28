const express=require('express')
const { register,login } = require('../controllers/user-controller')
const authMiddleware = require('../middlware/authMiddleware')
const { registerValidation, loginValidation } = require('../ValidaFolder/validationbro')
const router=express.Router()

router.post('/register', registerValidation, register)

router.post('/login',loginValidation, login)

router.get('/profile', authMiddleware, (req,res)=>{
      res.json({message:"protected route bro" ,
        name:req.user.name
        }
      )
})
module.exports=router