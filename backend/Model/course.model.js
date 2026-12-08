import mongoose from "mongoose";


const courseSchema=new mongoose.Schema({
    title:{
        type:String,
        required:true,
        maxlength:100,
        minlength:8
    },
    description:{
        type:String,
        required:true
    },
    category:{
        type:String,
        required:true,
        trim:true

    },
    teacher:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"usercollection",
        required:true
    },
    image:{
        type:String
    },
    fees:{
        type:Number,
        required:true
    },
    status:{
        type:String,
        enum:["draft","publish"],
        default:"draft"
    }
},{
     timestamps: true
});
const Courses=mongoose.model("course",courseSchema);
export default Courses;