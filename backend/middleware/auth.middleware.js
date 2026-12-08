
import jwt from "jsonwebtoken";
import User from "../Model/user.model.js";

export const verifyToken = async (req, res, next)=> {
    try {
        // Get token from cookie
        const existcookie = req.cookies?.token;

        if (!existcookie) {
            return res.status(401).json({
                message: "Unauthorized user. Please login."
            });
        }

        // Verify JWT token
        const validtoken = jwt.verify(
            existcookie,
            process.env.JWT_SECRET_KEY
        );

        // Find user using token ID
        const user = await User.findById(validtoken.id).select(
            "_id name email role status"
        )

        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }

        // Store user information in request
        req.user = user;

        // Continue to next controller
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or expired token"
        });
    }
};

export  const roleMiddleware=(requirerole)=>{
    return(req,res,next)=>{
        if(req.user?.role!==requirerole){
           return res.status(402).json({
            message:"access denied"
           })
          

        }
         next(); 
    }
};
