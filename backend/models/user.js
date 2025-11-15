const mongoose = require("mongoose");

// const mongoose=require("mongoose")({
const user=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        unique:true,
    },
    email:{
        type:String,
        required:true,
        unique:true,
    },
    password:{
        type:String,
        required:true,
    },
    address:{
        type:String,
        required:true,
    },
    avatar:{
        type:String,
        default:"https://img.freepik.com/premium-vector/user-icon-icon_1076610-59410.jpg",
    },
    role:{
        type:String,
        default:"user",
        enum:["user","admin"],
    },
    favourites:[
        {
        type:mongoose.Types.ObjectId,
        ref:"book",
        },
    ],
    cart:[
        {
        type:mongoose.Types.ObjectId,
        ref:"book",
        },
    ],
    orders:[
        {
        type:mongoose.Types.ObjectId,
        ref:"order",
        },
    ],

},
{timestamps:true}
);

module.exports=mongoose.model("user",user);




