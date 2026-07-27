import { Webhook } from "svix";
import { env } from "../config/env.js";
export async function clerkWebhook(req, res) {
    const svixId = req.header("svix-id");
    const svixTimestamp = req.header("svix-timestamp");
    const svixSignature = req.header("svix-signature");
    if (!svixId || !svixTimestamp || !svixSignature) {
        return res.status(400).json({
            success: false,
            message: "Missing Svix headers",
        });
    }
    const webhook = new Webhook(env.CLERK_WEBHOOK_SECRET);
    let event;
    try {
        event = webhook.verify(req.body, {
            "svix-id": svixId,
            "svix-timestamp": svixTimestamp,
            "svix-signature": svixSignature,
        });
    }
    catch {
        return res.status(400).json({
            success: false,
            message: "Invalid webhook signature",
        });
    }
    console.log(event);
    return res.status(200).json({
        success: true,
    });
}
//# sourceMappingURL=webhook.controller.js.map