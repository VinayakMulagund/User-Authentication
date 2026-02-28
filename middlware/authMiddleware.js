const jwt=require('jsonwebtoken')

module.exports=(req,res,next)=>{
      const token=req.header("Authorization")
      if(!token){
          return res.json({message:"no token found"})
      }
      try{
         const dd=jwt.verify(token,process.env.JWT_SECRET)
         req.user=dd 
         next()
      }
      catch(e){
          res.json({message:"invalid  token"})
      }
}