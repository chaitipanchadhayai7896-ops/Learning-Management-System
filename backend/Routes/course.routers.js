import express from "express";
import { roleMiddleware, verifyToken } from "../middleware/auth.middleware.js";
import { CreateCourse, deleteAllcourse, getAllcourse, updateAllcourse, updateCourseStatus } from "../Controller/course.controller.js";
import upload from "../middleware/image.middleware.js";
const router=express.Router();
router.post(
    "/create-course",
     upload.single("image"),
    verifyToken,
    roleMiddleware("teacher"),
    CreateCourse
    );
router.get(
    "/all-course",
    verifyToken,
    roleMiddleware("teacher"),
    getAllcourse
    );
router.put(
    "/update-course/:id",
    verifyToken,
    roleMiddleware("teacher"),
    updateAllcourse
    );
router.put(
    "/update-status/:id",
    verifyToken,
    roleMiddleware("teacher"),
    updateCourseStatus
    );
router.delete(
    "/delete-course/:id",
    verifyToken,
    roleMiddleware("teacher"),
    deleteAllcourse
    );
export default router;