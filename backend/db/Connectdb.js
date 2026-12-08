import mongoose from "mongoose";

const Connectdb=async()=>{
    try{
    await mongoose.connect("mongodb://localhost:27017/lms");
    console.log("database connection successful");
    }
    catch(error){
        console.log("database error",error.mesage);
        
        
    }
    

}
export default Connectdb;