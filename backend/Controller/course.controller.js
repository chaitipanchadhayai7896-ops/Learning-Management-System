import Courses from "../Model/course.model.js";
import { images } from "../services/image.services.js";
export async function CreateCourse(req,res) {
    try {
        const {title,description,category,fees}=req.body;
        if(!title || !description || !category ||!fees){
            return res.status(401).json({
                message:"All fields are required"
            })
        }
        let imageUrl="";
        if(req.file){
            const result=await images(  
            req.file.buffer,
            req.file.originalname
            );
            imageUrl=result.url;
        }
        const newCourse=await Courses.create({
            title,
            description,
            category,
            fees:Number(fees),
            image:imageUrl,
            teacher:req.user._id
        })
        return res.status(201).json({
            message:"Course created successfully",
            newCourse
        })
        
    } catch (error) {
         console.log("COURSE ERROR:", error);
        return res.status(500).json({
            message:error.message
        })
        
    }
    
}
export async function getAllcourse(req,res) {
    try {
        const teacherId=req.user._id;
        const findCourse=await Courses.find({
            teacher:teacherId
        }).sort({createdAt:-1})

        if(!findCourse){
            return res.status(404).json({
                message:"no course found"
            })
        }
        return res.status(201).json({
            message:"fetch the all courses successfully",
            findCourse,
            totalcourse:findCourse.length
        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
    
}
export async function deleteAllcourse(req,res) {
    try {

        const{id}=req.params;
        const deleteAllcourse=await Courses.findByIdAndDelete({
            _id:id,

        })
        return res.status(402).json({
            message:"delete course succesful",
            deleteAllcourse
        })
        
    } catch (error) {
        return res.status(500).json({
            message:error.message
        })
        
    }
    
}
export async function updateAllcourse(req, res) {
    try {
        const { id } = req.params;

        const { title, description, category, image, fees} = req.body;

        const updateAllcourse = await Courses.findByIdAndUpdate(
            id,
            {
                $set: {
                    title,
                    description,
                    category,
                    image,
                    fees
                }
            },
            {
                new: true
            }
        );

        return res.status(200).json({
            message: "Update course successful",
            updateAllcourse
        });

    } catch (error) {
        return res.status(500).json({
            message: error.message
        });
    }
}
export async function updateCourseStatus(req,res) {
    try {
        const{id}=req.params;
        const{status}=req.body;
        const updateStatus=await Courses.findOneAndUpdate({
            _id:id,
        },
        {
            $set:{
                status:status
            }
        },
            {
                returnDocument:"after",
                runValidators:true
            }
    )
    if(!updateStatus){
        return res.status(401).json({
            message:"status not found"
        })
    }
    return res.status(201).json({
        message:"status update successfully",
        updateStatus
    })
        
    } catch (error) {
          return res.status(500).json({
            message: error.message
        });
        
    }
    
}