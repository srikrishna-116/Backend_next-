import mongoose from "mongoose";
const userschema=new mongoose.Schema(
{
    name:{
        type:String,
        required:true,
    },
    reg_num:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        required:true,
    },
    Dob:{
        type:String,
        required:true,
    },
    password:{
        type:String,
        required:true,
    },
    cartItems:{tyep:Object,default:{}},
},
{minimize:false}    
);
const user=mongoose.model("user",userschema);
export default user;