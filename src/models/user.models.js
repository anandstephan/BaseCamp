import mongoose, {Schema} from "mongoose";
import bcrypt from "bcrypt"
const userSchema = new Schema({
    avatar:{type:{
        url:String,
        localPath:String
    },
    default:{
        url:"https://placehold.co/200x200",
        localPath:"https://placehold.co/200x200"
    }
}
},{
    timestamps:true
})

userSchema.pre('save',function(next){
    if(!this.isModified('password')) return next()
    this.password = bcrypt.hashSync(this.password,10)
    next()
})

export const User = mongoose.model('User',userSchema)