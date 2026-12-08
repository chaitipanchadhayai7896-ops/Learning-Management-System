import { approveTeacher, deleteUser, getAllStudent, getAllTeacher, getPendingTeacher,rejectTeacher} from "../Controller/admin.controller.js";
import express from "express";
import { roleMiddleware, verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.get(
    "/pending-teacher",
    verifyToken,
    roleMiddleware("admin"),
    getPendingTeacher
);
router.put(
    "/approve-teacher/:id",
    verifyToken,
    roleMiddleware("admin"),
    approveTeacher
);
router.put(
    "/reject-teacher/:id",
    verifyToken,
    roleMiddleware("admin"),
    rejectTeacher
);
router.get(
    "/getall-student/",
    verifyToken,
    roleMiddleware("admin"),
    getAllStudent
);
router.get(
    "/getall-teacher/",
    verifyToken,
    roleMiddleware("admin"),
    getAllTeacher
);
router.delete(
    "/deleteuser/:id",
    verifyToken,
    roleMiddleware("admin"),
    deleteUser
);

export default router;