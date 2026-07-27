import User, {} from "../models/user.model.js";
class UserRepository {
    async create(data) {
        return await User.create(data);
    }
    async findByClerkID(clerkId) {
        return User.findOne({ clerkId });
    }
    async findById(id) {
        return await User.findById(id);
    }
    async updateLastLogin(userId) {
        return await User.findByIdAndUpdate(userId, { lastLoginAt: new Date() }, { new: true });
    }
    async updateRole(userId, role) {
        await User.findByIdAndUpdate(userId, { role }, { new: true });
    }
    async delete(userId) {
        await User.findByIdAndDelete(userId);
    }
}
const userRepository = new UserRepository();
export default userRepository;
//# sourceMappingURL=user.repository.js.map