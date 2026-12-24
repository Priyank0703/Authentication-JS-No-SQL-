import { signupZod, signinZod } from "./auth.zod.js";
import User from "./auth.model.js";
import bcrypt from "bcrypt";
import { generateAccessToken, generateRefreshToken, verifyRefreshToken } from "./auth.utils.js";


export const handleSingup = async (req, res) => {
    try {
        const validationResult = await signupZod.safeParseAsync(req.body);
        if (validationResult.error) return res.json({ success: false, message: "Validation failed", error: validationResult.error.issues });

        const { name, email, password } = validationResult.data;
        const userFound = await User.findOne({ email });
        if (userFound) return res.json({ success: false, message: "email already exist." });

        const hashedPassword = await bcrypt.hash(password, 10);
        const user = await User.create({ name, email, password: hashedPassword });
        return res.json({ success: true, message: "user created successfully.", user });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}


export const handleSignin = async (req, res) => {
    try {
        const validationResult = await signinZod.safeParseAsync(req.body);
        if (validationResult.error) return res.json({ success: false, message: "Validation failed", error: validationResult.error.issues });

        const { email, password } = validationResult.data;
        const userFound = await User.findOne({ email });
        if (!userFound) return res.json({ success: false, message: "invalid credentials." });

        const isMatch = await bcrypt.compare(password, userFound.password);
        if (!isMatch) return res.json({ success: false, message: "invalid credentials." });

        const accessToken = generateAccessToken({ id: userFound._id });
        const refreshToken = generateRefreshToken({ id: userFound._id });
        res.cookie("refreshToken", refreshToken, { httpOnly: true, secure: true });

        const hashedRefreshToken = await bcrypt.hash(refreshToken, 10);
        userFound.refreshToken = hashedRefreshToken;
        await userFound.save();

        return res.json({ success: true, message: "user signed in successfully.", user: userFound, accessToken });
    }
    catch (error) {
        return res.json({ success: false, message: error.message });
    }
}


export const resetRefreshToken = async (req, res) => {
    try {
        const { refreshToken } = req.cookies;
        if (!refreshToken) return res.json({ success: false, message: "refresh token not found." });

        const decoded = verifyRefreshToken(refreshToken);

        const userFound = await User.findById(decoded.id);
        if (!userFound) return res.json({ success: false, message: "user not found." });

        const isMatch =  bcrypt.compare(refreshToken, userFound.refreshToken);
        if (!isMatch) return res.json({ success: false, message: "invalid refresh token." });

        const newAccessToken = generateAccessToken({ id: userFound._id });
        const newRefreshToken = generateRefreshToken({ id: userFound._id });
        res.cookie("refreshToken", newRefreshToken, { httpOnly: true, secure: true });

        return res.json({ success: true, message: "refresh token reset successfully.", accessToken: newAccessToken });
    }catch (error) {
        return res.json({ success: false, message: error.message });
    }
}



export const handleLogout = async (req, res) => {
    try {
        const { refreshToken } = req.cookies;
        if (!refreshToken) return res.json({ success: false, message: "refresh token not found." });

        const decoded = verifyRefreshToken(refreshToken);

        const userFound = await User.findById(decoded.id);
        if (!userFound) return res.json({ success: false, message: "user not found." });

        userFound.refreshToken = undefined;
        await userFound.save();

        res.clearCookie("refreshToken");
        return res.json({ success: true, message: "user logged out successfully." });
    }catch (error) {
        return res.json({ success: false, message: error.message });
    }
}


export const handleDashboard = async (req, res) => {
    try {
        const userFound = await User.findById(req?.user?.id);
        if (!userFound) return res.json({ success: false, message: "user not found." });
        return res.json({ success: true, message: "Welcome to dashboard.", user: userFound });
    } catch (error) {
        return res.json({ success: false, message: error.message });
    }
}