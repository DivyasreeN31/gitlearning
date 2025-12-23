const mongoose=require('mongoose')
const BookSchema=new mongoose.Schema({
    name:{ type:String, required:true},
    author:{ type:String, required:true},
    isavailable:{ type:String, required:true},
    pass:{ type:String, required:true}

})

const BookModel=mongoose.model("book",BookSchema)
module.exports=BookModel