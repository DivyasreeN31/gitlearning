const express=require('express')
const router=express.Router()
const mongoose=require('mongoose')
const app=express();
app.use(express.json())
const BookModel=require('../model/BookModel')



   

router.get('/book',async(req,res)=>{
    try{
        const book=await BookModel.find()
        res.send(book)
    }catch(error){
        res.send(error.message)
    }
})
router.post('/addbook',async(req,res)=>{
    try{
        const {name,author,isavailable}=req.body
    const newBook=new BookModel({
        name,author,isavailable
    })
     await newBook.save()
     res.send(newBook)
    }catch(error){
        res.send(error.message)
    }
  

    
})


module.exports=router
