const mongoose=require("mongoose");

const restaurantSchema=new mongoose.schema({
    name:{
        type:String,
        required:[true,"Restaurant name is required"],
        unique:[true,"Restaurant name should have unique value"],
    },
    cloudinaryImageId:{type:String},
    locality:{type:String},
    areaName:{type:String},
    costForTwo:{type:String},
    cuisines:{String},
    avgRating:{type:Number},
    parentId:{type:String},
    avgRatingString:{type:String},
    totalRatingString:{type:String},
    nextCloseTime:{type:String},
    opened:{
        type:Boolean,
        default:true,
        enum:{
            values:[true,false],
            message:"you can write true or false only",
        },
    },
},
{
    timestamps:true,
},
);
const Restaurant=mongoose.model("restaurant",restaurantSchema);
module.exports=Restaurant;