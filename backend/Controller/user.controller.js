
import User from "../Model/user.model.js";
import { images } from "../middleware/image.middleware.js";
import jwt from "jsonwebtoken";
import bcrypt from "bcryptjs"
import dotenv from "dotenv";
dotenv.config();

//  async function UserRegistration(req,res){
//     try {
//         const {name,email,password}=req.body;
//         console.log(name,email,password);
        
//         if(!name||!email||!password){
//             return res.status(400).json({
//                 message:"name email password must be required"
//             })
//         }
//         const existingUser=await User.findOne({
//             email
//         })
//         if(existingUser){
//             return res.status(401).json({
//                 message:"user alrady exists"
//             })
//         }
//         // console.log("hashpass");
//         // console.log(password);
        
//         const hashpassword = await bcrypt.hash(password,12);
//         // console.log(hashedPassword);
        
//         const newUser=await User.create({
//             name,
//             email,
//             password:hashpassword
//         });
    
//          console.log(newUser);
         
//         const token=jwt.sign({
//             id:newUser._id
//         },
//         process.env.JWT_SECRET_KEY,
//         {expiresIn:"1d"}
//     )
//       console.log(token);
      
//     res.cookie("token",token);
//         res.status(201).json({
//             message:"user registration successful",
//             newUser:{
//                 id:newUser._id,
//                 name:newUser.name,
//                 email:newUser.email,
//                 password:newUser.password
//             }
//         })
    
//     }
//      catch (error) {
//         res.status(500).json({
//             message:error.message
//         })
//     }
// }



async function StudentRegistration(req, res) {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "name email password must be required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(401).json({
                message: "user already exists"
            });
        }

        // if (!req.file) {
        //     return res.status(400).json({
        //         message: "Profile image is required"
        //     });
        // }

        // ImageKit Upload
        // const imageResponse = await images(
        //     req.file.buffer,
        //     req.file.originalname
        // );

        // Password Hash
        const hashpassword = await bcrypt.hash(password, 12);

        // MongoDB Save
        const newUser = await User.create({
            name,
            email,
            password: hashpassword,
            role:"student",
            status:"approve"
            // profileimage: imageResponse.url
        });

        const token = jwt.sign(
            { id: newUser._id ,role:newUser.role},
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1d" }
        );

        res.cookie("token", token);

        return res.status(201).json({
            message: "user registration successful",
            token,
            newUser: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                // profileimage: newUser.profileimage
            }
        });

    } catch (error) {

        console.log(error.message);

        return res.status(500).json({
            message: error.message
        });
    }
}


async function TeacherRegistration(req, res) {
    try {

        const { name, email, password } = req.body;

        if (!name || !email || !password) {
            return res.status(400).json({
                message: "name email password must be required"
            });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.status(401).json({
                message: "user already exists"
            });
        }

        // if (!req.file) {
        //     return res.status(400).json({
        //         message: "Profile image is required"
        //     });
        // }

        // ImageKit Upload
        // const imageResponse = await images(
        //     req.file.buffer,
        //     req.file.originalname
        // );

        // Password Hash
        const hashpassword = await bcrypt.hash(password, 12);

        // MongoDB Save
        const newUser = await User.create({
            name,
            email,
            password: hashpassword,
            role:"teacher",
            status:"pending",
            // profileimage: imageResponse.url
        });

        const token = jwt.sign(
            { id: newUser._id ,role:newUser.role},
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1d" }
        );

        res.cookie("token", token);

        return res.status(201).json({
            message: "user registration successful",
            newUser: {
                id: newUser._id,
                name: newUser.name,
                email: newUser.email,
                // profileimage: newUser.profileimage
            }
        });

    } catch (error) {

        console.log(error.message);

        return res.status(500).json({
            message: error.message
        });
    }
}



async function UserLogin(req, res) {
    try {
        const { email, password } = req.body;

        console.log("Login Data:", email, password);

        if (!email || !password) {
            return res.status(400).json({
                message: "email and password must be require"
            });
        }

        const validData = await User.findOne({ email });

        if (!validData) {
            return res.status(400).json({
                message: "Email not exist"
            });
        }

        const validpass = await bcrypt.compare(password, validData.password);

        if (!validpass) {
            return res.status(401).json({
                message: "password not match"
            });
        }
        if(validData.status!=="approve"){
            return res.status(400).json({
                message:"your account is waiting for approvel"
            })
        }

        const token = jwt.sign(
            { id: validData._id ,role:validData.role},
            process.env.JWT_SECRET_KEY,
            { expiresIn: "1d" }
        );

        res.cookie("token", token);

        return res.status(200).json({
            message: "user login successful",
            validData,
            User: {
                id: validData._id,
                name: validData.name,
                email: validData.email
            }
        });

    } catch (error) {
        console.log(error.message);
        return res.status(500).json({
            message: error.message
        });
    }
}



 async function userLogout(req,res){
  try {
      res.clearCookie("token",{
          httpOnly:true,
          secure:true
      })
      res.status(201).json({
          message:"User logout successfully"
      })
  } catch (error) {
    res.status(500).json({
        message:error.message
    })
    
  }
 }



// async function getUserProfile(req, res) {
//     try {
//         return res.status(200).json({
//             message: "Profile fetched successfully",
//             user: {
//                 id: req.user._id,
//                 name: req.user.name,
//                 profileimage: req.user.profileimage
//             }
//         });

//     } catch (error) {
//         return res.status(500).json({
//             message: error.message
//         });
//     }
// }

export{
    StudentRegistration,
    TeacherRegistration,
    UserLogin,
    userLogout
    // getUserProfile
}