import userRepository from "../repositories/user.repository.js";
import {} from "../models/user.model.js";
class UserService {
    async createUser(data) {
        const existingUser = await userRepository.findByClerkID(data.clerkId);
        if (existingUser) {
            return existingUser;
        }
        return await userRepository.create(data);
    }
    async getUserByClerkId(clerkId) {
        return await userRepository.findByClerkID(clerkId);
    }
    async updateLastLogin(clerkId) {
        const user = await userRepository.findByClerkID(clerkId);
        if (!user) {
            throw new Error("User not found");
        }
        return userRepository.updateLastLogin(user.id);
    }
}
const userService = new UserService();
export default userService;
//# sourceMappingURL=user.services.js.map