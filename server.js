const express=require('express')
const cors=require('cors')
const dotenv=require('dotenv').config()

const dd=require('./config/db')

const app=express()

app.use(express.json())
app.use(cors())
dd()

app.use('/api/auth', require('./routes/authRoute'))

app.listen(process.env.PORT,()=>{
      console.log(`Server running on ${process.env.PORT}`)
})