const jwt=require('jsonwebtoken')
const mongoose = require('mongoose');
const UserModel=require('../model/UserModel')
//middleware
const auth=async(req,res,next)=>{
    try{
        const {token}=req.cookies
        console.log(token)
        if(!token){
            return res.json("no token found")
        }

        

        const decoded=await jwt.verify(token,"BACKEND181225")
        console.log(decoded)
        if(!decoded){
            return res.json("invalid token")
        }
        const {userid}=decoded
        const userdata=await UserModel.findById(userid)
        console.log(userdata)
        
        if (!userdata){
            return res.send({message:"no user found"    })
        }
        req.user=userdata;
        req.role=userdata.role;
        next();

    }catch(error){
        res.send(error.message)
    }
}
module.exports=auth;

