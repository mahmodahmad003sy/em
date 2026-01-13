import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";

export class UserService {
  private userRepository = AppDataSource.getRepository(User);

  async getUserById(id: string): Promise<Omit<User, "password">> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new Error("user not found");
    }

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  async getAllUsers(): Promise<Omit<User, "password">[]> {
    const users = await this.userRepository.find({
      order: { createdAt: "DESC" },
    });

    return users.map(
      ({ password, ...userWithoutPassword }) => userWithoutPassword
    );
  }

  async blockUser(id: string): Promise<Omit<User, "password">> {
    const user = await this.userRepository.findOne({
      where: { id },
    });

    if (!user) {
      throw new Error("user not found");
    }

    user.isActive = false;
    await this.userRepository.save(user);

    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }

  canAccessUser(
    requesterId: string,
    requesterRole: string,
    targetUserId: string
  ): boolean {
    if (requesterRole === UserRole.ADMIN) {
      return true;
    }

    return requesterId === targetUserId;
  }
}
