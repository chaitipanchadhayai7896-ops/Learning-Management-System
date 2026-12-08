import { Router } from "express";

import {
    UserLogin,
    userLogout,
    StudentRegistration,
    TeacherRegistration,
    // getUserProfile
} from "../Controller/user.controller.js";

// import upload from "../Middleware/image.middleware.js";
// import { verifyToken } from "../Middleware/auth.middleware.js";

const router = Router();

// Student Registration
router.post(
    "/studentregistration",
    // upload.single("profileimage"),
    StudentRegistration
);

// Teacher Registration
router.post(
    "/teacherregistration",
    // upload.single("profileimage"),
    TeacherRegistration
);

// User Login
router.post("/login", UserLogin);

// User Profile
// router.get("/profile", verifyToken, getUserProfile);

// User Logout
router.post("/logout", userLogout);

export default router;

