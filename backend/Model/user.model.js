

import mongoose from "mongoose";

const mongooseschema = new mongoose.Schema({

    name: {
        type: String,
        required: true
    },

    email: {
        type: String,
        required: true,
        unique: true
    },

    password: {
        type: String,
        required: true
    },

    role: {
        type: String,
        required: true,
        enum: ["student", "teacher", "admin"],
        default: "student"
    },

    status: {
        type: String,
        required: true,
        enum: ["pending", "approve", "rejected"],
        default: "approve"
    }

}, {
    timestamps: true
});

const User = mongoose.model("usercollection", mongooseschema);

export default User;