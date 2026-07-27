import { Router } from "express";
const router = Router();
router.get("/test", (req, res) => {
    res.json({
        status: "ok",
        message: "Auth route is working",
        auth: req.auth
    });
});
export default router;
//# sourceMappingURL=auth.routes.js.map