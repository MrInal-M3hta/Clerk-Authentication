import { Schema, type InferSchemaType } from "mongoose";
declare const userSchema: Schema<any, import("mongoose").Model<any, any, any, any, any, any, any>, {}, {}, {}, {}, {
    timestamps: true;
}, {
    clerkId: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    role: "ADMIN" | "USER";
    isActive: boolean;
    lastLoginAt?: NativeDate | null;
} & import("mongoose").DefaultTimestampProps, import("mongoose").Document<unknown, {}, {
    clerkId: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    role: "ADMIN" | "USER";
    isActive: boolean;
    lastLoginAt?: NativeDate | null;
} & import("mongoose").DefaultTimestampProps, {
    id: string;
}, Omit<import("mongoose").DefaultSchemaOptions, "timestamps"> & {
    timestamps: true;
}> & Omit<{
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
}, "id"> & import("mongoose").HydratedDocumentOverrides<{
    id: string;
}>, unknown, {
    createdAt: NativeDate;
    updatedAt: NativeDate;
    clerkId: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    role: "ADMIN" | "USER";
    isActive: boolean;
    lastLoginAt?: NativeDate | null;
} & {
    _id: import("mongoose").Types.ObjectId;
} & {
    __v: number;
}>;
export type UserDocument = InferSchemaType<typeof userSchema>;
declare const User: import("mongoose").Model<{
    clerkId: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    role: "ADMIN" | "USER";
    isActive: boolean;
    lastLoginAt?: NativeDate | null;
} & import("mongoose").DefaultTimestampProps, {}, {}, {}, import("mongoose").Document<unknown, {}, {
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
}, any, {
    clerkId: string;
    email: string;
    username: string;
    firstname: string;
    lastname: string;
    role: "ADMIN" | "USER";
    isActive: boolean;
    lastLoginAt?: NativeDate | null;
} & import("mongoose").DefaultTimestampProps>;
export default User;
//# sourceMappingURL=user.model.d.ts.map