import type { CreateUserDto } from "../dtos/create-user.dto.js";
import type { UpdateUserDto } from "../dtos/update-user.dto.js";
import User, { type UserDocument } from "../models/user.model.js";

class UserRepository {
  async create(data: UserDocument | CreateUserDto) {
    return await User.create(data);
  }

  async findByClerkID(clerkId: string) {
    return User.findOne({ clerkId });
  }

  async findById(id: string) {
    return await User.findById(id);
  }

  async updateLastLogin(userId: string) {
    return await User.findByIdAndUpdate(
      userId,
      { lastLoginAt: new Date() },
      { new: true },
    );
  }

  async updateRole(userId: string, role: "USER" | "ADMIN") {
    await User.findByIdAndUpdate(userId, { role }, { new: true });
  }

  async delete(userId: string) {
    await User.findByIdAndDelete(userId);
  }

  async updateByClerkId(clerkId: string, data: UpdateUserDto) {
    return User.findOneAndUpdate({ clerkId }, data, { new: true });
  }

  async deleteByClerkId(clerkId: string) {
    return User.findOneAndDelete({ clerkId });
  }
}

const userRepository = new UserRepository();

export default userRepository;
