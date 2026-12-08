import mongoose from "mongoose";
const attendenceSchema=new mongoose.Schema({
    teacher:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"usercollection",
        required:true
    },
    date:{
        type:String,
        required:true
    },
    markin:{
        type:Date,
        required:true
    },
    markout:{
        type:Date,
        required:true
    },
    totalduration:{
        type:Number

    },
    status:{
        type:String,
        enum:["present","absent"],
        default:"absent"

    }

},{
     timestamps: true
    });
    attendenceSchema.index({teacher:1,date:1},{unique:true})
    const attendence=mongoose.model("Attendence",attendenceSchema);
    export default attendence;