import jwt from "jsonwebtoken";

export const generateAccessToken = (userId) => {
    const accessToken = jwt.sign(userId, process.env.JWT_ACCESS_SECRET, { expiresIn: "15m" });
    return accessToken;
}


export const generateRefreshToken = (userId) => {
    const refreshToken = jwt.sign(userId, process.env.JWT_REFRESH_SECRET, { expiresIn: "7d" });
    return refreshToken;
}

export const verifyAccessToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_ACCESS_SECRET);
        return decoded
    } catch (error) {
        return { success: false, message: error.message };
    }
}

export const verifyRefreshToken = (token) => {
    try {
        const decoded = jwt.verify(token, process.env.JWT_REFRESH_SECRET);
        return decoded;
    } catch (error) {
        return { success: false, message: error.message };
    }
}
