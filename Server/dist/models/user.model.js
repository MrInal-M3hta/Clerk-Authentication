import { Schema, model } from "mongoose";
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
    firstname: {
        type: String,
        default: "",
        trim: true
    },
    lastname: {
        type: String,
        default: "",
        trim: true
    },
    role: {
        type: String,
        enum: ["USER", "ADMIN"],
        default: "USER"
    },
    isActive: {
        type: Boolean,
        default: true
    },
    lastLoginAt: {
        type: Date,
        default: null
    }
}, { timestamps: true });
const User = model("User", userSchema);
export default User;
//# sourceMappingURL=user.model.js.map