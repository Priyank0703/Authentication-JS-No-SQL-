import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        trim: true,
        required: [true, "FirstName is required"],
        minlength: 2,
        maxlength: 50
    },
    email: {
        type: String,
        trim: true,
        required: [true, "email is required"],
        unique: true,
        lowercase: true
    },
    password: {
        type: String,
        minLength: 5,
        required: [true, "Password is required"],
    },
    refreshToken: {
        type: String,
    }
}, {
    timestamps: true
})


const User = mongoose.model("User", userSchema)
export default User