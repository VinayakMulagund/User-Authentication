const mongoose=require('mongoose')


const dd=async()=>{
     try{
          await mongoose.connect(process.env.DB_URL)
         console.log("connected to db")
     }
     catch(e){
            console.log(e.message)
     }
      
}

module.exports=dd