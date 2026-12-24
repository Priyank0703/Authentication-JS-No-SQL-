import { verifyAccessToken } from "./auth.utils.js";

const isLoggedIn = (req, res, next) => {
    if(!req.headers.authorization.startsWith("Bearer ")) 
        return res.json({ success: false, message: "Authorization header starts with Bearer." });

    const accessToken = req.headers.authorization?.split(" ")[1];
    if (!accessToken) return res.json({ success: false, message: "access token not found." });

    const decoded = verifyAccessToken(accessToken);
    if (!decoded) return res.json({ success: false, message: "invalid access token." });

    req.user = decoded;
    next();
}

export { isLoggedIn };