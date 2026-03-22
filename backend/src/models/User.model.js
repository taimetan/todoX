import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
    {
        username: {
            type: String,
            required: true,
            trim: true,
            unique: true,
        },
        hashedPassword: {
            type: String,
            required: true,
            trim: true
        },
        displayName: {
            type: String,
            required: true,
        },
        lastLogin: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
)

const User = mongoose.model("User", userSchema);

export default User;