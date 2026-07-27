import { type UserDocument } from "../models/user.model.js";
declare class UserService {
    createUser(data: UserDocument): Promise<import("mongoose").Document<unknown, {}, {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }>;
    getUserByClerkId(clerkId: string): Promise<(import("mongoose").Document<unknown, {}, {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
    updateLastLogin(clerkId: string): Promise<(import("mongoose").Document<unknown, {}, {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps, {}, import("mongoose").DefaultSchemaOptions> & {
        clerkId: string;
        email: string;
        username: string;
        firstname: string;
        lastname: string;
        role: "ADMIN" | "USER";
        isActive: boolean;
        lastLoginAt?: NativeDate | null;
    } & import("mongoose").DefaultTimestampProps & {
        _id: import("mongoose").Types.ObjectId;
    } & {
        __v: number;
    } & {
        id: string;
    }) | null>;
}
declare const userService: UserService;
export default userService;
//# sourceMappingURL=user.services.d.ts.map