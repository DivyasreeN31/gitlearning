const express=require('express')
const mongoose=require('mongoose')
const router=express.Router()
const app=express();
app.use(express.json())
const bcrypt=require('bcrypt')
const UserModel=require('../model/UserModel')
const validator=require('validator')
const jwt=require('jsonwebtoken')
const auth=require('../middleware/auth');


//signup route
router.post("/signup",async(req,res)=>{
    try{
        const {name,email,pass}=req.body
        if(!validator.isEmail(email)){
            return res.json("invalid email")
        }
        if (!validator.isStrongPassword(pass)){
            return res.json("pass is not strong")
        }
        const hashed=await bcrypt.hash(pass,10)
        const signup=new UserModel({name,pass:hashed,email })
        await signup.save()
        res.json({message:"student registered sucessfully",data:signup})
    }catch(error){
        res.send(error.message)
    }
})

//login
router.post('/login',async(req,res)=>{
    try{
        const {email,pass}=req.body;
        const login= await UserModel.findOne({email:email});
        if (!login){
            return res.status(401).json({message: 'invalid credentials'})
        }
        
        const verify=await bcrypt.compare(pass,login.pass)
        if(!verify){
            return res.status(401).json({message: 'invalid credentials'})
        }
        const token=await jwt.sign({userid:login._id},"BACKEND181225");
        console.log(token)
        res.cookie("token",token)
        res.json({message: `${login.name} login success`, data: {name: login.name}})
        
        }
        catch(error){
            res.json({message:error.message})
        }
})

router.get('/user',auth,async(req,res)=>{
    try{
        const user=await UserModel.find()
        res.send(user)
    }catch(error){
        res.json({message:error.message})
    }
})


router.get('/userid/:id',auth,async(req, res)=>{
    try{
        
        const loggeduser=req.user;
        console.log(loggeduser);
        const {id}=req.params
        const user=await UserModel.findById(id)

        if (!user){
            return res.send({message:"no user found"    })
        }

        res.send(user)
    }catch(error){
        res.send(error.message)
    }
});


// router.post('/addUser',async(req,res)=>{
//     try{
//         const {name,email}=req.body
//     const newUser=new UserModel({
//         name,email
//     })
//      await newUser.save()
//      res.send(newUser)
//     }catch(error){
//         res.json({message:error.message})
//     }

    
// })


module.exports=router
