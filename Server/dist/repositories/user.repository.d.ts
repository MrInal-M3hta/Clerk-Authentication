import { type UserDocument } from "../models/user.model.js";
declare class UserRepository {
    create(data: UserDocument): Promise<import("mongoose").Document<unknown, {}, {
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
    findByClerkID(clerkId: string): Promise<(import("mongoose").Document<unknown, {}, {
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
    findById(id: string): Promise<(import("mongoose").Document<unknown, {}, {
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
    updateLastLogin(userId: string): Promise<(import("mongoose").Document<unknown, {}, {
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
    updateRole(userId: string, role: "USER" | "ADMIN"): Promise<void>;
    delete(userId: string): Promise<void>;
}
declare const userRepository: UserRepository;
export default userRepository;
//# sourceMappingURL=user.repository.d.ts.map