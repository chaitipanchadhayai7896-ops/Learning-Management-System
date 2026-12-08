import express from "express";
import{imagecontroller} from "../Controller/image.controller.js";
import upload from "../middleware/image.middleware.js";

const router=express.Router();
router.post("/image",upload.single("image"),imagecontroller);




export default router;