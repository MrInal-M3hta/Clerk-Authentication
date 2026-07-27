import { type Request, type Response, type NextFunction} from "express";
import { getAuth } from "@clerk/express";

import userService from "../services/user.services.js";


export async function authMiddleware(req: Request, res: Response, next: NextFunction){
    const {userId} = getAuth(req)

    if (!userId) {
        return res.status(401).json({
            success: false,
            message: "Unauthorized"
        });
    }

    const user = await userService.getUserByClerkId(userId);

    if (!user) {
        return res.status(404).json({
            success: false,
            message: "User not Found!!"
        });
    }

    req.user = user;

    next();
};