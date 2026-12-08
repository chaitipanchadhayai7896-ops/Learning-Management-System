import mongoose from "mongoose";
const imageSchema=new mongoose.Schema({
    image:{
        type:String,
        require:true
    },
    fileid:{
        type:String,
        require:true
    }
});
const image=mongoose.model("Image",imageSchema);

export default image;