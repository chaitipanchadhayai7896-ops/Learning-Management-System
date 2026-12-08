import User from "../Model/user.model.js"
export async  function getPendingTeacher(req,res){
    try {
        const teacher=await User.find({
            role:"teacher",
            status:"pending"
        }).select("-password")
        if(!teacher){
            return res.status(401).json({
                message:"Pending teacher is not approve"
            })
        }
        return res.status(201).json({
            message:"pending teacher fetched successfully",
            teacher
            
        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
    }
}
export async function approveTeacher(req,res) {
    try {
        const {id}=req.params
        const teacher=await User.findByIdAndUpdate({
            _id:id,
            role:"teacher",
            status:"pending"
        },
        {
            $set:{
            status:"approve"
            }
        },
            {
                returnDocument:"after",
                runValidators:true
            }
            
            
        ).select("-password");
        if(!teacher){
            return res.status(404).json({
                message:"pending teacher not exists"
            })
        }
        return res.status(202).json({
            message:"teacher approve successfully",
            teacher
        })

        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
    
}
export async function rejectTeacher(req,res) {
    try {
        const {id}=req.params
        const teacher=await User.findByIdAndUpdate({
            _id:id,
            role:"teacher",
            status:"pending"
        },
        {
            $set:{
            status:"rejected"
            }
        },
            {
                returnDocument:"after",
                runValidators:true
            }
            
            
        ).select("-password");
        if(!teacher){
            return res.status(404).json({
                message:"pending teacher not exists"
            })
        }
        return res.status(202).json({
            message:"teacher rejected successfully",
            teacher
        })

        
    } catch (error) {
        res.status(500).json({
            message:error.message
        })
        
    }
    
}
export async function getAllStudent(req,res){
    try {
        const student=await User.find({
            role:"student"
        }).select("-password");
        if(!student){
            return res.status(401).json({
                message:"student not found"
            })
        }
        return res.status(201).json({
            message:"all student fetch successfully",
            student,
            studentlength:student.length
        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
}
export async function getAllTeacher(req,res){
    try {
        const teacher=await User.find({
            role:"teacher"
        }).select("-password");
        if(!teacher){
            return res.status(401).json({
                message:"teacher not found"
            })
        }
        return res.status(201).json({
            message:"all teacher fetch successfully",
            teacher,
            teacherlength:teacher.length
        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }

}
export async function deleteUser(req,res){
    try {
         const {id}=req.params;
         const userDelete=await User.findOneAndDelete({
            _id:id,
            role:{$in:["student","teacher"]},
         })
         if(!userDelete){
            return res.status(401).json({
                message:"user not found"
            })
         }
         return res.status(201).json({
            message:"all  delete user fetch successfully",
            userDelete
         })

        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
}