import mongoose from "mongoose";
import "dotenv/config";
import User from "../Model/user.model.js";
import bcrypt from "bcryptjs";

async function Admin() {
    try {
        await mongoose.connect(process.env.MONGO_URI);
        console.log("MongoDB Connected");

        const newUser = await User.findOne({
            role: "admin"
        });

        if (newUser) {
            console.log("Admin already exists");
            return;
        }

        const hashpass = await bcrypt.hash(
            String(process.env.ADMIN_PASSWORD),
            12
        );

        await User.create({
            name: "chaiti",
            email: process.env.ADMIN_EMAIL,
            password: hashpass,
            role: "admin",
            status: "approve"
        });

        console.log("Admin created successfully");

    } catch (error) {
        console.log("Admin Creation Error:", error.message);
    } finally {
        await mongoose.disconnect();
    }
}

Admin();