const express=require('express');
const mongoose=require('mongoose')
const app=express()
const connectDB=require('./connection/Connect')
app.use(express.json())
const cookieParser=require('cookie-parser')


app.use(cookieParser())
const BookRoute=require('./routes/BookRoute')
const UserRoute=require('./routes/UserRoute')

app.use('/',BookRoute)
app.use('/',UserRoute)


connectDB().then(()=>{
    app.listen(3000,()=>{
    console.log("http://localhost:3000")
    console.log("server is running on port 3000");
})
})
.catch((error)=>{
    console.log(error)
})
