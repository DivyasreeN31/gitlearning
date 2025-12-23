const mongoose=require('mongoose')
const bcrypt=require('bcrypt')

const UserSchema=new mongoose.Schema(
    {
        name:{ type:String, required:true},
        email:{ type:String, required:true,unique:true},
        pass:{ type:String, required:true}
    }
)

UserSchema.pre('save', async function(next) {
    if (!this.isModified('pass')) return next()
    this.pass = await bcrypt.hash(this.pass, 10)
    next()
})





UserSchema.methods.comparePassword = async function(password) {
    return bcrypt.compare(password, this.pass)
}

const UserModel=mongoose.model("user",UserSchema)
module.exports=UserModel