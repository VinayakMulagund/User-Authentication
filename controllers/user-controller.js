const User=require('../models/user-model')
const _=require('lodash')
const bcrypt=require('bcryptjs')
const jwt=require("jsonwebtoken")
const{validationResult}=require('express-validator')

exports.register=async(req,res)=>{

    const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.json({errors:errors.array()})
    }
      const data=_.pick(req.body,["name", "email", "password"])
      const{name,email,password}=data 
      if(!name|| !email || !password){
          return res.json({message:"All fields are empty"})
      }

      const user=await User.findOne({email})
      if(user){
          return res.json({message:"user already used"})
      }

      const salt=await bcrypt.genSalt(10)
      const hashed=await bcrypt.hash(password,salt)

      const user1=new User({
         name:name,
         email:email,
         password:hashed
      })

      await user1.save()
      res.json({
        message:"User regiustered Successsfully",
        password:password
      })
}

exports.login=async(req,res)=>{
     const errors=validationResult(req)
    if(!errors.isEmpty()){
        return res.json({errors:errors.array()})
    }
      const data=_.pick(req.body,["email", "password"])
      const{email,password}=data 

      
 
      const data1=await User.findOne({email})
      if(!data1){
          return res.json({message:"user not registered"})
      }

      const pp=await bcrypt.compare(password,data1.password)
      if(!pp){
          return res.json({message:"Password Incorrect"})
      }

      const token=jwt.sign(
        {id:data._id},
        process.env.JWT_SECRET,
        {expiresIn:"2h"}
      )

      res.json({
         message:"User Loggedin Sucessfully",
         token:token,
         user:_.pick(data1,["password", "name"])
      })

}