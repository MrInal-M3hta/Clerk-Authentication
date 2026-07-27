import userRepository from "../repositories/user.repository.js";
import { type UserDocument } from "../models/user.model.js";
import type { UpdateUserDto } from "../dtos/update-user.dto.js";
import type { CreateUserDto } from "../dtos/create-user.dto.js";

class UserService {

    async createUser (data: UserDocument | CreateUserDto) {
        const existingUser = await userRepository.findByClerkID(data.clerkId);
        if(existingUser){
            return existingUser;
        }

        return await userRepository.create(data);
    }

    async getUserByClerkId(clerkId: string) {
        return await userRepository.findByClerkID(clerkId);
    }

    async updateLastLogin(clerkId: string) {
        const user = await userRepository.findByClerkID(clerkId);

        if (!user) {
            throw new Error("User not found");
        }

        return userRepository.updateLastLogin(user.id);
    }

    async updateUser(clerkId: string, data: UpdateUserDto) {
        return userRepository.updateByClerkId(clerkId, data);
    }

    async deleteUser (clerkId: string){
        return userRepository.deleteByClerkId(clerkId)
    }
}

const userService = new UserService()

export default userService;