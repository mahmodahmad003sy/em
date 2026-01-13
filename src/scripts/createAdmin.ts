import "reflect-metadata";
import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { AppDataSource } from "../config/database";
import { User, UserRole } from "../entities/User";

dotenv.config();

const createAdmin = async () => {
  try {
    await AppDataSource.initialize();

    const userRepository = AppDataSource.getRepository(User);

    const existingAdmin = await userRepository.findOne({
      where: { email: "admin@example.com" },
    });

    if (existingAdmin) {
      console.log("admin exist");
      await AppDataSource.destroy();
      return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);

    const admin = userRepository.create({
      fullName: "admin",
      birthDate: new Date("1994-01-01"),
      email: "admin@example.com",
      password: hashedPassword,
      role: UserRole.ADMIN,
      isActive: true,
    });

    await userRepository.save(admin);

    console.log("admin created successfully");
    console.log("Creds: admin@example.com/admin123");

    await AppDataSource.destroy();
  } catch (error) {
    console.error("error creating admin:", error);
    process.exit(1);
  }
};

createAdmin();
