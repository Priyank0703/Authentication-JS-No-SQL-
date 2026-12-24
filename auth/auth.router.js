import { Router } from "express"
import { handleSignin, handleSingup, resetRefreshToken, handleLogout, handleDashboard } from "./auth.controller.js";
import { isLoggedIn } from "./auth.middleware.js";

const authRouter = Router();

authRouter.post("/signup", handleSingup);
authRouter.post("/signin", handleSignin);
authRouter.get("/reset-refresh-token", resetRefreshToken);
authRouter.get("/logout", isLoggedIn, handleLogout);
authRouter.get("/dashboard", isLoggedIn, handleDashboard)


export default authRouter