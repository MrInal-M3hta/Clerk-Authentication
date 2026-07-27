import {Schema, model, type InferSchemaType} from "mongoose";
import { string } from "zod";

const userSchema = new Schema({

    clerkId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },

    email: {
        type: String,
        required: true,
        unique: true,
        lowercase: true,
        trim: true
    },

    username: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },

    firstName: {
        type: String,
        default: "",
        trim: true
    },

    lastName: {
        type: String,
        default: "",
        trim: true
    },

    role: {
        type: String,
        enum :["USER", "ADMIN"],
        default: "USER"
    },

    imageUrl: {
        type: String,
        default: ""
    },

    isActive: {
        type: Boolean,
        default: true
    },

    lastLoginAt: {
        type: Date,
        default: null
    }
}, {timestamps: true});

export type UserDocument = InferSchemaType<typeof userSchema>

const User = model<UserDocument>("User", userSchema)

export default User;
