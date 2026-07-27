import { z } from "zod";
import dotenv from "dotenv";
dotenv.config();
const envSchema = z.object({
    NODE_ENV: z.enum(["development", "production", "test"]).default("development"),
    PORT: z.coerce.number().default(6000),
    CLIENT_URL: z.string().url(),
    CLERK_SECRET_KEY: z.string().min(1),
    CLERK_WEBHOOK_SECRET: z.string().min(1),
    CLERK_PUBLISHABLE_KEY: z.string().min(1)
});
export const env = envSchema.parse(process.env);
//# sourceMappingURL=env.js.map