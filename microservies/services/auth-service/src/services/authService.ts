import { LoginResponse } from "../models/authModel";
import { prisma } from "../config/prisma";

export async function login(): Promise<LoginResponse> {
  const users = await prisma.user.findMany();

  return {
    service: "auth-service",
    message: "Users fetched successfully",
    data: users,
  };
}
